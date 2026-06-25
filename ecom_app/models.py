from django.conf import settings
from django.contrib.auth.models import AbstractUser
from django.db import models
from django.contrib.auth.base_user import BaseUserManager



class User(AbstractUser):
    username = None
    email = models.EmailField(unique=True)
    USERNAME_FIELD = 'email'
    REQUIRED_FIELDS = []



class Products(models.Model):
    productTypes=[
    ('electronics', 'Electronics'),
    ('fashion', 'Fashion'),
    ('home_kitchen', 'Home & Kitchen'),
    ('beauty_health', 'Beauty & Health'),
    ('sports_outdoor', 'Sports & Outdoor'),
    ('books_stationery', 'Books & Stationery'),
]
    name=models.CharField(max_length=50)
    category=models.CharField(max_length=50,choices=productTypes)
    desc=models.CharField(max_length=200)
    price=models.DecimalField(max_digits=8, decimal_places=2)
    img=models.URLField()

    def __str__(self):
        return self.name


class Orders(models.Model):
    class OrderStatusChoices(models.TextChoices):
        pending = 'pending', 'Pending'
        confirmed = 'completed', 'Completed'

    person_name = models.CharField(max_length=100, null=True, blank=True)
    contact_number = models.CharField(max_length=50)
    address = models.CharField(max_length=250)
    debit_card_number = models.IntegerField()
    user=models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE)
    order_status=models.CharField(choices=OrderStatusChoices.choices, max_length=15)
    products=models.ManyToManyField(Products, through='OrderItems')
    created_at = models.DateTimeField(auto_now_add=True, null=True, blank=True)
    total_price = models.DecimalField(max_digits=10, decimal_places=2, default=0)


    def __str__(self):
        return f"{self.user} Order"
    

class OrderItems(models.Model):
    order=models.ForeignKey(Orders, on_delete=models.CASCADE, related_name='items')
    product=models.ForeignKey(Products, on_delete=models.CASCADE)
    price = models.DecimalField(max_digits=8, decimal_places=2)
    quantity=models.SmallIntegerField()
