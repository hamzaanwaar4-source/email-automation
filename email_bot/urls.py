from django.urls import path
from .views import FetchEmailsView, GenerateDraftView, SendEmailView, ComposeAndSendView, BulkSendView

urlpatterns = [
    path('fetch/', FetchEmailsView.as_view(), name='fetch-emails'),
    path('draft/<int:email_id>/', GenerateDraftView.as_view(), name='generate-draft'),
    path('send/<int:response_id>/', SendEmailView.as_view(), name='send-email'),
    path('compose/', ComposeAndSendView.as_view(), name='compose-send'),
    path('bulk-send/', BulkSendView.as_view(), name='bulk-send'),
]
