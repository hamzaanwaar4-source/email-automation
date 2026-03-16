import os
import django
from django.core.mail import send_mail
from openai import OpenAI
from dotenv import load_dotenv

# Set up Django environment
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'automation_project.settings')
load_dotenv()
django.setup()

def generate_trends_json():
    api_key = os.getenv('OPENAI_API_KEY')
    if not api_key:
        return [
            {"title": "Hyperautomation", "desc": "Integrating AI with robotic processes for maximum efficiency."},
            {"title": "Predictive Analytics", "desc": "Using data to anticipate market shifts before they happen."}
        ]

    try:
        client = OpenAI(api_key=api_key)
        # Requesting specific format to avoid markdown baggage
        prompt = "List 5 latest trends in AI Business Automation for 2026. For each, give a short title and a 2-sentence description. Format: Title: Description Title: Description"
        completion = client.chat.completions.create(
            model="gpt-4o",
            messages=[{"role": "user", "content": prompt}],
            max_tokens=600
        )
        raw = completion.choices[0].message.content.strip()
        # Simple parsing logic
        trends = []
        lines = [line.strip() for line in raw.split('\n') if line.strip()]
        for line in lines:
            if ':' in line:
                title, desc = line.split(':', 1)
                trends.append({"title": title.replace('*', '').strip(), "desc": desc.replace('*', '').strip()})
        return trends
    except Exception:
        return [{"title": "AI Workforce Augmentation", "desc": "AI systems working alongside humans to boost productivity."}]

def send_formatted_email():
    recipient = "hamzaanwaar4@gmail.com"
    trends = generate_trends_json()
    
    subject = "📈 Intelligence Report: AI Business Trends (2026)"
    
    # Building a clean HTML body
    html_content = f"""
    <div style="font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; max-width: 600px; margin: auto; padding: 20px; border: 1px solid #e2e8f0; border-radius: 12px; color: #1e293b;">
        <div style="background: linear-gradient(135deg, #3b82f6, #06b6d4); padding: 30px; border-radius: 8px 8px 0 0; text-align: center;">
            <h1 style="color: white; margin: 0; font-size: 24px;">AI Business Assistant</h1>
            <p style="color: rgba(255,255,255,0.9); margin-top: 5px;">Latest Intelligence Briefing</p>
        </div>
        
        <div style="padding: 25px; background: #fff;">
            <h2 style="color: #334155; font-size: 20px; border-bottom: 2px solid #3b82f6; padding-bottom: 8px;">Hello Hamza,</h2>
            <p style="font-size: 16px; line-height: 1.6;">Here is your executive briefing on the latest trends in AI Business Automation for early 2026, formatted for readability:</p>
            
            <div style="margin-top: 25px;">
    """
    
    for trend in trends:
        html_content += f"""
                <div style="margin-bottom: 20px;">
                    <h3 style="color: #2563eb; margin-bottom: 5px; font-size: 18px;">{trend['title']}</h3>
                    <p style="margin: 0; font-size: 14px; color: #475569; line-height: 1.5;">{trend['desc']}</p>
                </div>
        """
        
    html_content += """
            </div>
            
            <div style="margin-top: 30px; padding: 15px; background: #f8fafc; border-radius: 8px; font-size: 13px; color: #64748b;">
                <strong>Sync Status:</strong> Your AI suite is fully active and synced with your verified email address.
            </div>
        </div>
        
        <div style="text-align: center; padding: 20px; font-size: 12px; color: #94a3b8;">
            Sent by your AI Assistant Suite &bull; 2026 Professional Edition
        </div>
    </div>
    """
    
    # Plain text fallback for systems that don't support HTML
    text_content = "Hello Hamza,\n\nLatest AI Trends Briefing for 2026:\n\n"
    for trend in trends:
        text_content += f"{trend['title'].upper()}\n{trend['desc']}\n\n"
    
    try:
        print(f"Sending premium formatted email to {recipient}...")
        send_mail(
            subject,
            text_content,
            os.getenv('EMAIL_ADDRESS'),
            [recipient],
            fail_silently=False,
            html_message=html_content
        )
        print("✅ Premium formatted email sent successfully!")
    except Exception as e:
        print(f"❌ Failed to send email: {e}")

if __name__ == "__main__":
    send_formatted_email()
