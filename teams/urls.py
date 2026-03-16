from django.urls import path
from .views import TeamMemberList, TeamActivityList

urlpatterns = [
    path('members/', TeamMemberList.as_view(), name='team-members'),
    path('activity/', TeamActivityList.as_view(), name='team-activity'),
]
