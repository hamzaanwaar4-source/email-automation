import imaplib
import email as email_lib
from email.header import decode_header
import os
from openai import OpenAI
from django.conf import settings
from django.utils import timezone
from django.core.mail import send_mail
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from rest_framework.parsers import MultiPartParser, FormParser, JSONParser

from .models import EmailMessage, EmailResponse
from .serializers import EmailMessageSerializer, EmailResponseSerializer


class EmailService:
    """Helper service for IMAP, AI, and sending operations."""

    @staticmethod
    def fetch_latest_inbox(limit=5):
        user, password = os.getenv('EMAIL_ADDRESS'), os.getenv('EMAIL_PASSWORD')
        if not (user and password):
            return []
        fetched = []
        try:
            mail = imaplib.IMAP4_SSL("imap.gmail.com")
            mail.login(user, password)
            mail.select("inbox")
            _, messages = mail.search(None, "ALL")
            ids = messages[0].split()[-limit:]
            for e_id in reversed(ids):
                _, data = mail.fetch(e_id, "(RFC822)")
                msg = email_lib.message_from_bytes(data[0][1])
                subject, enc = decode_header(msg["Subject"])[0]
                if isinstance(subject, bytes):
                    subject = subject.decode(enc or "utf-8")
                sender = msg.get("From")
                body = ""
                if msg.is_multipart():
                    for part in msg.walk():
                        if part.get_content_type() == "text/plain":
                            body = part.get_payload(decode=True).decode()
                            break
                else:
                    body = msg.get_payload(decode=True).decode()
                email_obj, _ = EmailMessage.objects.get_or_create(
                    sender=sender, subject=subject, defaults={'body': body}
                )
                fetched.append(email_obj)
            mail.logout()
        except Exception as e:
            print(f"IMAP Error: {e}")
        return fetched

    @staticmethod
    def generate_content(topic, tone="professional"):
        api_key = os.getenv('OPENAI_API_KEY')
        if not api_key:
            return f"Hello,\n\nHere is an update on {topic}.\n\nBest regards,\nAI Business Assistant"
        try:
            client = OpenAI(api_key=api_key)
            prompt = f"Write a {tone} email body about: {topic}. Do NOT use markdown formatting like ** or ##. Use plain text only. Keep it concise and professional."
            completion = client.chat.completions.create(
                model="gpt-4o",
                messages=[{"role": "user", "content": prompt}],
                max_tokens=400
            )
            return completion.choices[0].message.content.strip()
        except Exception as e:
            return f"Hello,\n\nRegarding {topic} — we wanted to share the latest updates.\n\nBest regards"

    @staticmethod
    def send_to_recipients(subject, body, recipients):
        sender = os.getenv('EMAIL_ADDRESS')
        results = {"sent": [], "failed": []}
        for r in recipients:
            r = r.strip()
            if not r or '@' not in r:
                continue
            try:
                send_mail(subject, body, sender, [r], fail_silently=False)
                results["sent"].append(r)
            except Exception as e:
                results["failed"].append({"email": r, "error": str(e)})
        return results


class FetchEmailsView(APIView):
    def get(self, request):
        EmailService.fetch_latest_inbox()
        if not EmailMessage.objects.exists():
            EmailMessage.objects.create(sender="demo@example.com", subject="Hello!", body="Welcome to your AI workspace.")
        emails = EmailMessage.objects.all().order_by('-received_at')
        return Response(EmailMessageSerializer(emails, many=True).data)


class GenerateDraftView(APIView):
    def post(self, request, email_id):
        email_msg = EmailMessage.objects.get(id=email_id)
        draft_text = EmailService.generate_content(
            f"Reply to: {email_msg.subject}\nOriginal: {email_msg.body}"
        )
        response = EmailResponse.objects.create(
            original_email=email_msg, draft_body=draft_text
        )
        return Response(EmailResponseSerializer(response).data)


class SendEmailView(APIView):
    def post(self, request, response_id):
        res_obj = EmailResponse.objects.get(id=response_id)
        if res_obj.sent_at:
            return Response({"status": "already sent"})
        try:
            if settings.EMAIL_HOST_USER and settings.EMAIL_HOST_PASSWORD:
                send_mail(
                    f"Re: {res_obj.original_email.subject}",
                    res_obj.draft_body,
                    settings.EMAIL_HOST_USER,
                    [res_obj.original_email.sender]
                )
            res_obj.sent_at = timezone.now()
            res_obj.is_approved = True
            res_obj.save()
            res_obj.original_email.is_processed = True
            res_obj.original_email.save()
            return Response({"message": "Sent", "at": res_obj.sent_at})
        except Exception as e:
            return Response({"error": str(e)}, status=500)


class ComposeAndSendView(APIView):
    """Generate AI content and send to manually entered emails."""
    def post(self, request):
        subject = request.data.get('subject', 'AI Business Update')
        topic = request.data.get('topic', '')
        recipients = request.data.get('recipients', [])  # list of email strings

        if not recipients:
            return Response({"error": "No recipients provided"}, status=400)
        if not topic:
            return Response({"error": "Topic is required"}, status=400)

        body = EmailService.generate_content(topic)
        results = EmailService.send_to_recipients(subject, body, recipients)
        results["generated_body"] = body
        return Response(results)


class BulkSendView(APIView):
    """Upload an Excel file with emails and send AI-generated content to all."""
    parser_classes = [MultiPartParser, FormParser]

    def post(self, request):
        file = request.FILES.get('file')
        subject = request.data.get('subject', 'AI Business Update')
        topic = request.data.get('topic', '')

        if not file:
            return Response({"error": "No file uploaded"}, status=400)
        if not topic:
            return Response({"error": "Topic is required"}, status=400)

        # Parse Excel file
        try:
            import openpyxl
            wb = openpyxl.load_workbook(file)
            ws = wb.active
            recipients = []
            for row in ws.iter_rows(min_row=1, values_only=True):
                for cell in row:
                    if cell and isinstance(cell, str) and '@' in cell:
                        recipients.append(cell.strip())
            recipients = list(set(recipients))  # deduplicate
        except Exception as e:
            return Response({"error": f"Failed to parse file: {str(e)}"}, status=400)

        if not recipients:
            return Response({"error": "No valid emails found in file"}, status=400)

        body = EmailService.generate_content(topic)
        results = EmailService.send_to_recipients(subject, body, recipients)
        results["generated_body"] = body
        results["total_found"] = len(recipients)
        return Response(results)
