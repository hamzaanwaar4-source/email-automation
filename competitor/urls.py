from django.urls import path
from .views import CompetitorAnalysisView

urlpatterns = [
    path('analyze/', CompetitorAnalysisView.as_view(), name='competitor-analyze'),
]
