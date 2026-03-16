from django.db import models

class TeamMember(models.Model):
    name = models.CharField(max_length=255)
    role = models.CharField(max_length=100)
    email = models.EmailField(unique=True)
    avatar_color = models.CharField(max_length=7, default="#3b82f6") # Hex color
    status = models.CharField(max_length=20, choices=[('Online', 'Online'), ('Away', 'Away'), ('Offline', 'Offline')], default='Offline')
    last_active = models.DateTimeField(auto_now=True)
    bio = models.TextField(blank=True)
    phone = models.CharField(max_length=20, default="+1 (555) 000-0000")
    location = models.CharField(max_length=100, default="Remote")

    def __str__(self):
        return self.name

class TeamActivity(models.Model):
    member = models.ForeignKey(TeamMember, on_delete=models.CASCADE, related_name='activities')
    action = models.CharField(max_length=255)
    timestamp = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.member.name}: {self.action}"
