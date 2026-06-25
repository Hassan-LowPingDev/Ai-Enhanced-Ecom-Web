from rest_framework import serializers
from ecom_app.models import Products, Orders, OrderItems
from django.utils import timezone
from django.db import transaction


class ProductSerializer(serializers.ModelSerializer):
    class Meta:
        model=Products
        fields=['pk','name','category','desc','price','img']



class OrderItemSerializer(serializers.ModelSerializer):
    product_img = serializers.CharField(source='product.img', read_only=True)
    product_name = serializers.CharField(source='product.name', read_only=True)
    class Meta:
        model = OrderItems
        fields = ['product', 'product_img', 'product_name', 'quantity', 'price']



class OrderSerializer(serializers.ModelSerializer):
    created_at = serializers.DateTimeField(default=timezone.now)
    items = OrderItemSerializer(many=True)
    class Meta:
        model = Orders
        fields=['pk','person_name','contact_number','address','debit_card_number','user','order_status','items','created_at','total_price']
        read_only_fields = ['pk', 'user']

    def create(self, validated_data):
        with transaction.atomic():
            products_data = validated_data.pop('items')
            order = Orders.objects.create(**validated_data)
            for i in products_data:
                OrderItems.objects.create(order=order, **i)
            return order
