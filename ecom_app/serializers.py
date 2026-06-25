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
    price = serializers.DecimalField(max_digits=8, decimal_places=2, read_only=True)

    class Meta:
        model = OrderItems
        fields = ['product', 'product_img', 'product_name', 'quantity', 'price']



class OrderSerializer(serializers.ModelSerializer):
    created_at = serializers.DateTimeField(default=timezone.now)
    items = OrderItemSerializer(many=True)
    class Meta:
        model = Orders
        fields=['pk','person_name','contact_number','address','debit_card_number','user','order_status','items','created_at','total_price']
        read_only_fields = ['pk', 'user', 'order_status', 'created_at', 'total_price']

    def validate(self, attrs):
        items = attrs.get('items', [])
        if not items:
            raise serializers.ValidationError({'items': 'Order must contain at least one product.'})
        for item in items:
            if item.get('quantity', 0) < 1:
                raise serializers.ValidationError({'quantity': 'Quantity must be at least 1.'})
        return attrs

    def create(self, validated_data):
        with transaction.atomic():
            products_data = validated_data.pop('items')
            order = Orders.objects.create(
                order_status=Orders.OrderStatusChoices.pending,
                total_price=0,
                **validated_data
            )
            total_price = 0
            for i in products_data:
                product = i['product']
                quantity = i['quantity']
                OrderItems.objects.create(
                    order=order,
                    product=product,
                    quantity=quantity,
                    price=product.price
                )
                total_price += product.price * quantity
            order.total_price = total_price
            order.save()
            return order
