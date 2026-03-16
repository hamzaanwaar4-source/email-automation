from django.db import models

class ContentPiece(models.Model):
    TYPES = [
        ('BLOG', 'Blog Post'),
        ('SOCIAL', 'Social Media Post'),
        ('EMAIL', 'Marketing Email'),
        ('LEAD_GEN', 'Lead Gen'),
        ('AD_COPY', 'Ad Copy'),
    ]
    
    topic = models.CharField(max_length=255)
    type = models.CharField(max_length=10, choices=TYPES)
    body = models.TextField()
    keywords = models.CharField(max_length=255, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)
    platform = models.CharField(max_length=50, blank=True) # e.g. LinkedIn, WordPress
    
    def __str__(self):
        return f"{self.type}: {self.topic}"
