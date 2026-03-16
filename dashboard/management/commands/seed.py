import random
from django.core.management.base import BaseCommand
from django.utils import timezone
from datetime import timedelta
from email_bot.models import EmailMessage, EmailResponse
from content_gen.models import ContentPiece
from competitor.models import Competitor, Product
from teams.models import TeamMember, TeamActivity

class Command(BaseCommand):
    help = 'Seeds the database with realistic data for the dashboard'

    def handle(self, *args, **kwargs):
        self.stdout.write('Clearing existing data...')
        EmailMessage.objects.all().delete()
        ContentPiece.objects.all().delete()
        Competitor.objects.all().delete()
        TeamMember.objects.all().delete()

        # 1. Seed Team Members
        self.stdout.write('Seeding Team Members...')
        roles = ['CEO', 'CTO', 'Lead Developer', 'UX Designer', 'Product Manager', 'Marketing Specialist', 'Data Scientist', 'Support Lead']
        colors = ["#3b82f6", "#10b981", "#f59e0b", "#ef4444", "#8b5cf6", "#ec4899"]
        team_members = []
        names = ["Alex Chen", "Sarah Miller", "James Wilson", "Emma Davis", "Michael Brown", "Olivia Taylor", "Ryan Garcia", "Sophia Lee"]
        
        for i, name in enumerate(names):
            member = TeamMember.objects.create(
                name=name,
                role=roles[i % len(roles)],
                email=f"{name.lower().replace(' ', '.')}@company.com",
                avatar_color=random.choice(colors),
                status=random.choice(['Online', 'Away', 'Offline']),
                bio=f"Passionate {roles[i % len(roles)]} working on the next generation of AI tools.",
                phone=f"+1 (555) {random.randint(100, 999)}-{random.randint(1000, 9999)}",
                location=random.choice(["New York, NY", "Remote", "San Francisco, CA", "London, UK", "Austin, TX"])
            )
            team_members.append(member)

        # 2. Seed Team Activity
        self.stdout.write('Seeding Team Activity...')
        actions = ["sent response", "generated content", "analyzed competitor", "updated goals", "shared a report", "logged in"]
        targets = ["Customer Inquiry #492", "LinkedIn Post", "TechCorp Pricing", "Q1 Objectives", "Weekly Stats", "System"]
        
        for _ in range(30):
            TeamActivity.objects.create(
                member=random.choice(team_members),
                action=random.choice(actions),
                timestamp=timezone.now() - timedelta(minutes=random.randint(5, 1000))
            )

        # 3. Seed Email Messages
        self.stdout.write('Seeding Email Messages...')
        subjects = ["Pricing Inquiry", "Partnership Opportunity", "Feature Request", "Bug Report", "Technical Support", "Newsletter Subscription", "Job Application", "Urgent Feedback"]
        senders = ["customer@gmail.com", "partner@startup.io", "user123@yahoo.com", "dev@openstack.org", "support@billing.com", "marketing@news.com"]
        categories = ['inquiry', 'lead', 'support', 'internal', 'newsletter']
        
        for _ in range(40):
            msg = EmailMessage.objects.create(
                sender=random.choice(senders),
                subject=random.choice(subjects),
                body="I am interested in learning more about your services and how you can help our business grow. Looking forward to your reply.",
                received_at=timezone.now() - timedelta(days=random.randint(0, 7), hours=random.randint(0, 23)),
                is_processed=random.choice([True, False]),
                category=random.choice(categories)
            )
            if msg.is_processed:
                EmailResponse.objects.create(
                    original_email=msg,
                    draft_body="Hello, thank you for reaching out. We would be happy to discuss our services with you. Here is a brief overview...",
                    is_approved=random.choice([True, False]),
                    sent_at=timezone.now() if random.choice([True, False]) else None
                )

        # 4. Seed Content Pieces
        self.stdout.write('Seeding Content Pieces...')
        topics = ["Benefits of AI in Marketing", "Remote Work Trends 2024", "Optimizing Email Workflows", "The Future of SaaS", "Building Scalable Systems", "Hiring Elite Talent"]
        platforms = ["LinkedIn", "WordPress", "Twitter", "Email", "Instagram"]
        types = ['BLOG', 'SOCIAL', 'EMAIL', 'LEAD_GEN', 'AD_COPY']
        
        for _ in range(25):
            ContentPiece.objects.create(
                topic=random.choice(topics),
                type=random.choice(types),
                body="This is an AI-generated piece of content focusing on industry best practices and innovative strategies for modern businesses.",
                keywords="AI, Business, Growth, Automation",
                platform=random.choice(platforms)
            )

        # 5. Seed Competitors & Products
        self.stdout.write('Seeding Competitors...')
        comp_names = ["TechCorp", "InnovateSoft", "Skyline AI", "NextGen Solutions", "Global Tech"]
        for name in comp_names:
            comp = Competitor.objects.create(
                name=name,
                url=f"https://{name.lower().replace(' ', '')}.com"
            )
            for i in range(random.randint(3, 8)):
                Product.objects.create(
                    competitor=comp,
                    name=f"{name} Pro v{i+1}",
                    price=random.uniform(49.0, 499.0),
                    availability="In Stock",
                    url=f"{comp.url}/products/v{i+1}"
                )

        self.stdout.write(self.style.SUCCESS(f'Successfully seeded database with {len(names)} members, 40 emails, 25 content pieces, and 5 competitors.'))
