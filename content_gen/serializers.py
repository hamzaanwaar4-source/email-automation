from rest_framework import serializers
from .models import ContentPiece

class ContentPieceSerializer(serializers.ModelSerializer):
    class Meta:
        model = ContentPiece
        fields = '__all__'
