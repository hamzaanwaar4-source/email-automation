from datetime import timedelta
from django.db.models import Count, Avg, Q, functions
from django.utils import timezone
from rest_framework.views import APIView
from rest_framework.response import Response

from email_bot.models import EmailMessage, EmailResponse
from email_bot.serializers import EmailMessageSerializer
from content_gen.models import ContentPiece
from content_gen.serializers import ContentPieceSerializer
from competitor.models import Competitor, Product
from competitor.serializers import CompetitorSerializer, ProductSerializer
from teams.models import TeamMember

class DashboardStatsView(APIView):
    """
    Aggregates metrics for the overview dashboard.
    Uses Django's ORM aggregation for efficient data retrieval.
    """
    
    def get(self, request):
        now = timezone.now()
        month_ago = now - timedelta(days=30)
        week_ago = now - timedelta(days=7)

        # 1. Summary Metrics
        summary = {
            'total_emails': EmailMessage.objects.count(),
            'unread_emails': EmailMessage.objects.filter(is_processed=False).count(),
            'processed_emails': EmailMessage.objects.filter(is_processed=True).count(),
            'total_drafts': EmailResponse.objects.count(),
            'approved_drafts': EmailResponse.objects.filter(is_approved=True).count(),
            'total_content': ContentPiece.objects.count(),
            'content_this_month': ContentPiece.objects.filter(created_at__gte=month_ago).count(),
            'total_competitors': Competitor.objects.count(),
            'total_products': Product.objects.count(),
            'total_team': TeamMember.objects.count(),
        }

        # 2. Email Categories Breakdown
        category_colors = {
            'inquiry': '#0EA5E9', 'lead': '#10B981', 'support': '#F59E0B',
            'internal': '#8B5CF6', 'newsletter': '#EC4899', None: '#6B7280',
        }
        
        email_qs = EmailMessage.objects.values('category').annotate(count=Count('id'))
        total_emails = summary['total_emails']
        
        email_categories = [
            {
                'name': (item['category'] or 'Uncategorized').replace('_', ' ').title(),
                'value': item['count'],
                'color': category_colors.get(item['category'], '#6B7280'),
                'percentage': round((item['count'] / total_emails) * 100, 1) if total_emails else 0
            }
            for item in email_qs
        ]

        # 3. Email History (Last 7 Days)
        # Using TruncDay for efficient DB filtering
        history_qs = (
            EmailMessage.objects.filter(received_at__gte=week_ago)
            .annotate(day=functions.TruncDay('received_at'))
            .values('day')
            .annotate(count=Count('id'))
            .order_by('day')
        )
        
        # Fill gaps in history if no emails were received on some days
        history_map = {item['day'].strftime('%a'): item['count'] for item in history_qs}
        email_history = []
        for i in range(6, -1, -1):
            day_name = (now - timedelta(days=i)).strftime('%a')
            email_history.append({'name': day_name, 'value': history_map.get(day_name, 0)})

        # 4. Competitor Insights
        competitors = Competitor.objects.prefetch_related('products').all()
        competitor_list = []
        for comp in competitors:
            products = comp.products.all()
            prices = [p.price for p in products]
            competitor_list.append({
                'id': comp.id,
                'name': comp.name,
                'url': comp.url,
                'last_scraped': comp.last_scraped.isoformat() if comp.last_scraped else None,
                'product_count': products.count(),
                'avg_price': round(float(sum(prices) / len(prices)), 2) if prices else 0,
                'min_price': round(float(min(prices)), 2) if prices else 0,
                'max_price': round(float(max(prices)), 2) if prices else 0,
            })

        return Response({
            'timestamp': now.isoformat(),
            'summary': summary,
            'email': {
                'categories': email_categories,
                'recent': EmailMessageSerializer(EmailMessage.objects.order_by('-received_at')[:10], many=True).data,
                'history': email_history,
            },
            'content': {
                'by_type': list(ContentPiece.objects.values('type').annotate(count=Count('id'))),
                'by_platform': list(ContentPiece.objects.values('platform').annotate(count=Count('id'))),
                'recent': ContentPieceSerializer(ContentPiece.objects.order_by('-created_at')[:10], many=True).data,
            },
            'competitors': competitor_list,
        })

class DashboardEmailsView(APIView):
    def get(self, request):
        emails = EmailMessage.objects.select_related().all().order_by('-received_at')
        return Response(EmailMessageSerializer(emails, many=True).data)

class DashboardContentView(APIView):
    def get(self, request):
        content = ContentPiece.objects.all().order_by('-created_at')
        return Response(ContentPieceSerializer(content, many=True).data)

class DashboardCompetitorsView(APIView):
    def get(self, request):
        competitors = Competitor.objects.prefetch_related('products').all()
        result = []
        for comp in competitors:
            products = comp.products.all()
            prices = [p.price for p in products]
            result.append({
                'id': comp.id,
                'name': comp.name,
                'url': comp.url,
                'last_scraped': comp.last_scraped,
                'products': ProductSerializer(products, many=True).data,
                'avg_price': round(float(sum(prices) / len(prices)), 2) if prices else 0,
                'min_price': float(min(prices)) if prices else 0,
                'max_price': float(max(prices)) if prices else 0,
            })
        return Response(result)
