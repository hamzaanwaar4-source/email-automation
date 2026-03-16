from rest_framework import serializers
from .models import Competitor, Product

class ProductSerializer(serializers.ModelSerializer):
    class Meta:
        model = Product
        fields = ['name', 'price', 'availability', 'url']

class CompetitorSerializer(serializers.ModelSerializer):
    products = ProductSerializer(many=True, read_only=True)
    
    class Meta:
        model = Competitor
        fields = ['id', 'name', 'url', 'last_scraped', 'products']
