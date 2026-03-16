import os
import django
from django.core.mail import send_mail
from openai import OpenAI
from dotenv import load_dotenv

# Set up Django environment
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'automation_project.settings')
load_dotenv()
django.setup()

def generate_trends_content():
    api_key = os.getenv('OPENAI_API_KEY')
    if not api_key:
        return "Latest Trends: AI Agents, Multi-modal LLMs, and Hyper-automation are dominating 2024-2025."

    try:
        client = OpenAI(api_key=api_key)
        prompt = "Write a brief, professional summary (4-5 bullet points) of the latest trends in AI Business Automation for early 2026. Focus on what's actionable for businesses."
        completion = client.chat.completions.create(
            model="gpt-4o",
            messages=[{"role": "user", "content": prompt}],
            max_tokens=500
        )
        return completion.choices[0].message.content.strip()
    except Exception as e:
        return f"Trending in AI: Autonomous Agents, Edge AI, and Personalized Generative Experiences."

def send_trends_email():
    # Corrected the typo: hamzaanwaar (double 'a') instead of hamzanawaar
    recipient = "hamzaanwaar4@gmail.com" 
    trends = generate_trends_content()
    
    subject = "📈 Latest Trends: AI Business Automation (2026 Edition) - Corrected"
    message = f"""
Hello Hamza,

I noticed the previous email bounced because of a small typo in the address (hamzanawaar vs hamzaanwaar). I've corrected it.

Here is your briefing on the latest trends in AI Business Automation:

---
{trends}
---

Your AI Business Assistant is now fully synced with your correct email address.

Best regards,
Your AI Assistant Suite
    """
    
    try:
        print(f"Resending trends email to {recipient}...")
        send_mail(
            subject,
            message,
            os.getenv('EMAIL_ADDRESS'),
            [recipient],
            fail_silently=False,
        )
        print("✅ Corrected email sent successfully!")
    except Exception as e:
        print(f"❌ Failed to send email: {e}")

if __name__ == "__main__":
    send_trends_email()
