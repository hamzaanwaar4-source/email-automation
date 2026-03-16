from django.urls import path
from .views import GenerateContentView, ListContentView

urlpatterns = [
    path('generate/', GenerateContentView.as_view(), name='generate-content'),
    path('list/', ListContentView.as_view(), name='list-content'),
]
