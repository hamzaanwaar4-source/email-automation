from django.contrib import admin
from django.urls import path, include
from dashboard.health import health_check

urlpatterns = [
    path('admin/', admin.site.urls),
    path('health/', health_check, name='health_check'),
    path('api/competitor/', include('competitor.urls')),
    path('api/email/', include('email_bot.urls')),
    path('api/content/', include('content_gen.urls')),
    path('api/dashboard/', include('dashboard.urls')),
    path('api/teams/', include('teams.urls')),
]
