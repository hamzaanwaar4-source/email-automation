from django.urls import path
from .views import DashboardStatsView, DashboardEmailsView, DashboardContentView, DashboardCompetitorsView

urlpatterns = [
    path('stats/', DashboardStatsView.as_view(), name='dashboard-stats'),
    path('emails/', DashboardEmailsView.as_view(), name='dashboard-emails'),
    path('content/', DashboardContentView.as_view(), name='dashboard-content'),
    path('competitors/', DashboardCompetitorsView.as_view(), name='dashboard-competitors'),
]
