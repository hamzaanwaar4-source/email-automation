from rest_framework import serializers
from .models import EmailMessage, EmailResponse

class EmailResponseSerializer(serializers.ModelSerializer):
    class Meta:
        model = EmailResponse
        fields = ['id', 'draft_body', 'is_approved', 'sent_at']

class EmailMessageSerializer(serializers.ModelSerializer):
    responses = EmailResponseSerializer(many=True, read_only=True)
    
    class Meta:
        model = EmailMessage
        fields = ['id', 'sender', 'subject', 'body', 'received_at', 'is_processed', 'category', 'responses']
