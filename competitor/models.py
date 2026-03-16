from django.db import models

class Competitor(models.Model):
    name = models.CharField(max_length=255)
    url = models.URLField()
    last_scraped = models.DateTimeField(auto_now=True)

    def __str__(self):
        return self.name

class Product(models.Model):
    competitor = models.ForeignKey(Competitor, related_name='products', on_delete=models.CASCADE)
    name = models.CharField(max_length=255)
    price = models.DecimalField(max_digits=10, decimal_places=2)
    availability = models.CharField(max_length=50, default="Unknown")
    url = models.URLField()
    scraped_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.name} - ${self.price}"
