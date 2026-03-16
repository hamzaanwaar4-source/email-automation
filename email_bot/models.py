from django.db import models

class EmailMessage(models.Model):
    sender = models.EmailField()
    subject = models.CharField(max_length=255)
    body = models.TextField()
    received_at = models.DateTimeField(auto_now_add=True)
    is_processed = models.BooleanField(default=False)
    category = models.CharField(max_length=50, blank=True, null=True) # e.g. Support, Lead, Spam

    def __str__(self):
        return f"{self.sender}: {self.subject}"

class EmailResponse(models.Model):
    original_email = models.ForeignKey(EmailMessage, on_delete=models.CASCADE, related_name='responses')
    draft_body = models.TextField()
    is_approved = models.BooleanField(default=False)
    sent_at = models.DateTimeField(null=True, blank=True)
    
    def __str__(self):
        return f"Response to {self.original_email.id}"
