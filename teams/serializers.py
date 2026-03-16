from rest_framework import serializers
from .models import TeamMember, TeamActivity

class TeamMemberSerializer(serializers.ModelSerializer):
    class Meta:
        model = TeamMember
        fields = '__all__'

class TeamActivitySerializer(serializers.ModelSerializer):
    member_name = serializers.ReadOnlyField(source='member.name')
    
    class Meta:
        model = TeamActivity
        fields = '__all__'
