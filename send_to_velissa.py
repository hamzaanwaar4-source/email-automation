import os
import django
from django.core.mail import send_mail
from openai import OpenAI
from dotenv import load_dotenv

# Set up Django environment
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'automation_project.settings')
load_dotenv()
django.setup()

def generate_business_update():
    api_key = os.getenv('OPENAI_API_KEY')
    if not api_key:
        return [
            {"title": "Automation Suite Launch", "desc": "We have successfully deployed the core AI communication modules."},
            {"title": "Scalability Roadmap", "desc": "Phase 2 focuses on multi-platform integration and predictive analytics."}
        ]

    try:
        client = OpenAI(api_key=api_key)
        prompt = "Write 3 professional executive updates for a business called 'AI Business Assistant Suite'. Write in first person as Hamza. Format: Title: Description"
        completion = client.chat.completions.create(
            model="gpt-4o",
            messages=[{"role": "user", "content": prompt}],
            max_tokens=600
        )
        raw = completion.choices[0].message.content.strip()
        updates = []
        lines = [line.strip() for line in raw.split('\n') if line.strip()]
        for line in lines:
            if ':' in line:
                title, desc = line.split(':', 1)
                updates.append({"title": title.replace('*', '').strip(), "desc": desc.replace('*', '').strip()})
        return updates
    except Exception:
        return [{"title": "System Stabilization", "desc": "All core modules are now operational and optimized for real-world tasks."}]

def send_professional_to_velissa():
    recipient = "velissa44@gmail.com"
    updates = generate_business_update()
    
    subject = "🚀 Business Update: AI Automation Portfolio & Deployment"
    
    html_content = f"""
    <div style="font-family: 'Outfit', 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; max-width: 600px; margin: auto; padding: 20px; border: 1px solid #e2e8f0; border-radius: 12px; color: #1e293b;">
        <div style="background: linear-gradient(135deg, #1e293b, #334155); padding: 40px; border-radius: 12px 12px 0 0; text-align: center;">
            <h1 style="color: white; margin: 0; font-size: 26px; letter-spacing: 1px;">AI BUSINESS ASSISTANT</h1>
            <p style="color: #94a3b8; margin-top: 8px; font-size: 14px; text-transform: uppercase; tracking: 2px;">Executive Communication</p>
        </div>
        
        <div style="padding: 30px; background: #ffffff;">
            <p style="font-size: 16px; color: #475569;">Hello Velissa,</p>
            <p style="font-size: 16px; line-height: 1.7; color: #1e293b;">
                I'm pleased to share with you the latest progress on our <strong>AI Business Assistant Suite</strong>. 
                We have reached a significant milestone in our deployment phase, and I wanted to provide you with a high-level briefing on our current objectives:
            </p>
            
            <div style="margin-top: 30px;">
    """
    
    for item in updates:
        html_content += f"""
                <div style="margin-bottom: 25px; padding-left: 15px; border-left: 3px solid #3b82f6;">
                    <h3 style="color: #0f172a; margin: 0 0 5px 0; font-size: 17px;">{item['title']}</h3>
                    <p style="margin: 0; font-size: 14px; color: #64748b; line-height: 1.6;">{item['desc']}</p>
                </div>
        """
        
    html_content += """
            </div>
            
            <p style="font-size: 16px; line-height: 1.7; color: #1e293b; margin-top: 30px;">
                Our suite is now fully optimized for real-time market intelligence and automated communication. 
                I believe this framework sets a new standard for professional automation.
            </p>
            
            <div style="margin-top: 40px; padding-top: 20px; border-top: 1px solid #f1f5f9;">
                <p style="margin: 0; font-size: 16px; font-weight: bold; color: #0f172a;">Best regards,</p>
                <p style="margin: 5px 0 0 0; font-size: 15px; color: #3b82f6; font-weight: 500;">Hamza</p>
                <p style="margin: 2px 0 0 0; font-size: 12px; color: #94a3b8;">Founder, AI Assistant Suite</p>
            </div>
        </div>
        
        <div style="text-align: center; padding: 20px; font-size: 11px; color: #cbd5e1; background: #f8fafc; border-radius: 0 0 12px 12px;">
            This is an automated professional communication delivered via the AI Assistant Suite Deployment Engine.
        </div>
    </div>
    """
    
    text_fallback = "Hello Velissa,\n\nI'm sharing the latest progress on our AI Business Assistant Suite.\n\n"
    for item in updates:
        text_fallback += f"{item['title']}: {item['desc']}\n\n"
    text_fallback += "Best regards,\nHamza"
    
    try:
        print(f"Sending professional update as Hamza to {recipient}...")
        send_mail(
            subject,
            text_fallback,
            os.getenv('EMAIL_ADDRESS'),
            [recipient],
            fail_silently=False,
            html_message=html_content
        )
        print("✅ Professional email sent successfully!")
    except Exception as e:
        print(f"❌ Failed to send email: {e}")

if __name__ == "__main__":
    send_professional_to_velissa()
