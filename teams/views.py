from rest_framework import generics
from .models import TeamMember, TeamActivity
from .serializers import TeamMemberSerializer, TeamActivitySerializer

class TeamMemberList(generics.ListCreateAPIView):
    queryset = TeamMember.objects.all()
    serializer_class = TeamMemberSerializer

class TeamActivityList(generics.ListAPIView):
    queryset = TeamActivity.objects.all().order_by('-timestamp')
    serializer_class = TeamActivitySerializer
