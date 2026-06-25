from django.core.management.base import BaseCommand
from django.contrib.auth import get_user_model
from faker import Faker
import random
from urllib.parse import quote_plus

from ecom_app.models import Products, Orders, OrderItems


fake = Faker()
User = get_user_model()


CATEGORY_IMAGE_COLORS = {
    "electronics": ("0f172a", "e2e8f0"),
    "fashion": ("7c2d12", "ffedd5"),
    "home_kitchen": ("1f2937", "f3f4f6"),
    "beauty_health": ("831843", "fce7f3"),
    "sports_outdoor": ("14532d", "dcfce7"),
    "books_stationery": ("1d4ed8", "dbeafe"),
    "customized": ("4c1d95", "ede9fe"),
}


def build_product_image_url(name, category, index):
    background, text = CATEGORY_IMAGE_COLORS.get(category, ("334155", "f8fafc"))
    label = quote_plus(f"{name} {index}")
    return f"https://placehold.co/900x700/{background}/{text}.png?text={label}"


class Command(BaseCommand):
    help = "Seed database with 100 users, products, and orders"

    def handle(self, *args, **kwargs):

        # -----------------------------
        # CONFIG
        # -----------------------------
        categories = [
            "electronics",
            "fashion",
            "home_kitchen",
            "beauty_health",
            "sports_outdoor",
            "books_stationery",
        ]

        keywords = [
            "laptop", "phone", "headphones", "watch", "shoes",
            "skincare", "makeup", "furniture", "keyboard", "camera",
            "tablet", "speaker", "gaming", "shirt", "bag"
        ]

        PRODUCTS_DATA = [
    # ELECTRONICS
    ("iPhone 14", "electronics", "Apple smartphone with A15 Bionic chip", 999),
    ("Samsung Galaxy S23", "electronics", "Flagship Android smartphone", 899),
    ("MacBook Air M2", "electronics", "Lightweight Apple laptop", 1200),
    ("Dell XPS 13", "electronics", "Premium Windows ultrabook", 1100),
    ("Sony WH-1000XM5", "electronics", "Noise cancelling headphones", 350),
    ("AirPods Pro 2", "electronics", "Apple wireless earbuds", 249),
    ("Canon EOS R10", "electronics", "Mirrorless camera for photography", 980),
    ("Logitech MX Master 3S", "electronics", "Advanced wireless mouse", 99),
    ("iPad Air", "electronics", "Apple tablet for productivity", 599),
    ("Apple Watch Series 9", "electronics", "Smartwatch with health tracking", 399),

    # FASHION
    ("Nike Air Force 1", "fashion", "Classic white sneakers", 120),
    ("Adidas Ultraboost", "fashion", "Running shoes with comfort sole", 180),
    ("Levi's 501 Jeans", "fashion", "Classic straight fit denim", 70),
    ("H&M Hoodie", "fashion", "Comfortable cotton hoodie", 35),
    ("Zara Jacket", "fashion", "Stylish winter jacket", 90),
    ("Puma T-Shirt", "fashion", "Casual sports t-shirt", 25),
    ("Gucci Belt", "fashion", "Luxury leather belt", 450),
    ("Ray-Ban Sunglasses", "fashion", "UV protection sunglasses", 150),
    ("Rolex Watch (Replica)", "fashion", "Luxury style wristwatch", 300),
    ("Nike Tracksuit", "fashion", "Sportswear set", 110),

    # HOME & KITCHEN
    ("Non-stick Pan Set", "home_kitchen", "Cookware set for kitchen", 60),
    ("Philips Air Fryer", "home_kitchen", "Healthy cooking appliance", 120),
    ("Dyson Vacuum Cleaner", "home_kitchen", "Powerful cleaning device", 450),
    ("Wooden Dining Table", "home_kitchen", "6-seater dining table", 600),
    ("Coffee Maker", "home_kitchen", "Automatic espresso machine", 200),
    ("Blender Machine", "home_kitchen", "Smoothie blender", 80),
    ("LED Table Lamp", "home_kitchen", "Modern desk lighting", 25),
    ("Wall Clock", "home_kitchen", "Minimalist wall clock", 30),
    ("Microwave Oven", "home_kitchen", "Quick heating appliance", 150),
    ("Rice Cooker", "home_kitchen", "Automatic rice cooking pot", 70),

    # BEAUTY
    ("L'Oreal Face Cream", "beauty_health", "Hydrating skincare cream", 25),
    ("Nivea Lotion", "beauty_health", "Skin moisturizing lotion", 15),
    ("Maybelline Foundation", "beauty_health", "Makeup foundation", 20),
    ("Dove Shampoo", "beauty_health", "Hair care shampoo", 10),
    ("Oral-B Toothbrush", "beauty_health", "Electric toothbrush", 40),
    ("Perfume Set", "beauty_health", "Luxury fragrance set", 60),
    ("Hair Dryer", "beauty_health", "Fast drying hair tool", 35),
    ("Beard Trimmer", "beauty_health", "Electric grooming kit", 45),
    ("Face Mask Pack", "beauty_health", "Skincare mask set", 18),
    ("Lipstick Kit", "beauty_health", "Makeup lip color set", 22),

    # SPORTS
    ("Football", "sports_outdoor", "FIFA approved football", 25),
    ("Cricket Bat", "sports_outdoor", "English willow bat", 80),
    ("Yoga Mat", "sports_outdoor", "Non-slip exercise mat", 20),
    ("Dumbbell Set", "sports_outdoor", "Home workout weights", 100),
    ("Tennis Racket", "sports_outdoor", "Professional racket", 70),

    # BOOKS
    ("Python Programming Book", "books_stationery", "Learn Python from basics", 30),
    ("Django for Beginners", "books_stationery", "Web development guide", 28),
    ("Notebook Set", "books_stationery", "Stationery notebook pack", 10),
    ("Pen Set", "books_stationery", "Writing pen collection", 5)]

    
        # -----------------------------
        # 1. CREATE USERS
        # -----------------------------
        users = []
        for i in range(100):
            user = User.objects.create_user(
                email=fake.email(),
                password="test12345"
            )
            users.append(user)

        self.stdout.write(self.style.SUCCESS("100 Users created"))

        # -----------------------------
        # 2. CREATE PRODUCTS (with unique images)
        # -----------------------------
        products = []

        products = []

        for i in range(100):
            base = PRODUCTS_DATA[i % len(PRODUCTS_DATA)]

            name, category, desc, price = base

            image_url = build_product_image_url(name, category, i)

            product = Products.objects.create(
                name=f"{name} {i}",
                category=category,
                desc=desc,
                price=price,
                img=image_url
            )

            products.append(product)

        self.stdout.write(self.style.SUCCESS("100 Products created"))

        # -----------------------------
        # 3. CREATE ORDERS + ORDER ITEMS
        # -----------------------------
        statuses = ["pending", "confirmed"]

        for i in range(100):

            order = Orders.objects.create(
                user=random.choice(users),
                person_name=fake.name(),
                contact_number=fake.phone_number()[:50],
                address=fake.address()[:250],
                debit_card_number=random.randint(10000000, 99999999),
                order_status=random.choice(statuses),
                total_price=0
            )

            total = 0

            # each order has 1–5 items
            for _ in range(random.randint(1, 5)):
                product = random.choice(products)
                qty = random.randint(1, 3)

                OrderItems.objects.create(
                    order=order,
                    product=product,
                    price=product.price,
                    quantity=qty
                )

                total += product.price * qty

            order.total_price = total
            order.save()

        self.stdout.write(self.style.SUCCESS("100 Orders created successfully"))
