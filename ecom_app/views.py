from rest_framework.pagination import PageNumberPagination, LimitOffsetPagination
from .serializers import ProductSerializer, OrderSerializer
from django.db.models import Q, Case, When, IntegerField
from django.shortcuts import redirect, render
from django.utils import timezone
from django.http import JsonResponse
from django.shortcuts import render, redirect
from reportlab.pdfgen import canvas
from rest_framework import generics
from django.shortcuts import get_object_or_404
from ecom_app.models import Products, Orders, OrderItems, User
from rest_framework.permissions import IsAuthenticated
from django.contrib.auth import authenticate, login, logout
from rest_framework.decorators import api_view
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated
from rest_framework import status
from rest_framework.exceptions import ValidationError
from google import genai
from google.genai import types
import json
from django.db.models.functions import Lower


client = genai.Client(api_key='AIzaSyA16c-mJxa2FxlpRrMvPlegsNsHOn7A1k0')


def aiShoppingAssistant(request):
    if request.method == 'POST':
        data = json.loads(request.body)
        productDescription = data.get('product-description')
        response = client.models.generate_content(
        model="gemini-2.5-flash",
        contents=f"""
You are an ecommerce shopping assistant.

The user may describe one product or multiple products they need.
Convert each product need into JSON for finding matching products in an ecommerce database.

Available categories:
electronics, fashion, home_kitchen, beauty_health, sports_outdoor, books_stationery

Return only a JSON array.
Do not return a single JSON object.
Do not wrap the array inside another object.
Even if the user asks for only one product, return an array with one object.

Return only this JSON format:
[
    {{
        "core_keywords": [],
        "expanded_keywords": [],
        "feature_keywords": [],
        "category": "",
        "max_price": null
    }}
]

Rules:
- Each object in the array must represent one product need
- If user asks for one product, return one object inside the array
- If user asks for two or more products, return one object for each product
- core_keywords: main product names the user wants
- expanded_keywords: related product types, synonyms, and common brands
- feature_keywords: useful features, use cases, colors, size, material, or style
- category: choose only one from available categories
- max_price: use number only if user mentions budget for that product, otherwise null
- all text must be lowercase
- no explanation
- max 5 core keywords for each product
- max 10 expanded keywords for each product
- max 10 feature keywords for each product

Example 1:
User need: "I need wireless headphones under 80 dollars with good battery for gym"

Output:
[
    {{
        "core_keywords": ["headphones"],
        "expanded_keywords": ["wireless headphones", "bluetooth headphones", "earbuds", "sony", "jbl", "anker"],
        "feature_keywords": ["wireless", "bluetooth", "long battery", "gym", "sports", "sweat resistant"],
        "category": "electronics",
        "max_price": 80
    }}
]

Example 2:
User need: "I need a study desk lamp with warm light under 10 dollars and phone under 100 dollars"

Output:
[
    {{
        "core_keywords": ["desk lamp", "study lamp"],
        "expanded_keywords": ["table lamp", "reading lamp", "led lamp"],
        "feature_keywords": ["warm light", "low power", "modern", "energy efficient"],
        "category": "home_kitchen",
        "max_price": 10
    }},
    {{
        "core_keywords": ["phone"],
        "expanded_keywords": ["smartphone", "mobile phone", "android phone", "iphone"],
        "feature_keywords": [],
        "category": "electronics",
        "max_price": 100
    }}
]

User need: "{productDescription}"
""",
        config=types.GenerateContentConfig(responseMimeType="application/json")
            )
        print(response.text)
        ai_results = json.loads(response.text)
        products=[]
        for product_data in ai_results:
            core_keywords = product_data.get('core_keywords', [])
            expanded_keywords = product_data.get('expanded_keywords', [])
            feature_keywords = product_data.get('feature_keywords', [])
            category = product_data.get('category', '')
            max_price = product_data.get('max_price', None)
            query = Q()
            for keyword in (core_keywords + expanded_keywords + feature_keywords):
                query |= Q(name__icontains=keyword)
                query |= Q(category__icontains=keyword)
                query |= Q(desc__icontains=keyword)
            queryset = Products.objects.filter(Q(query) & Q(category=category))
            if max_price is not None:
                queryset=queryset.annotate(price_validated=
                                            Case(When(price__lte=max_price, then=0),
                                            default=1,
                                            output_field=IntegerField())).order_by('price_validated')
            serializer = ProductSerializer(queryset, many=True)
            products+=list(serializer.data)
        return JsonResponse({
            "products": products
            })
    return render(request, 'ai_shopping_assistant.html', {
        'signedIn':request.user.is_authenticated,
    })
        



def searchPageView(request):
    searchText = request.GET.get('searchText', '')
    response = client.models.generate_content(
        model="gemini-2.5-flash",
        contents=f"""
You are an ecommerce search assistant.

Convert the user search into JSON for product search.

Return related keywords, synonyms, product types, and common brands.
Make results useful for ecommerce search, not just exact words.

Available categories:
electronics, fashion, home_kitchen, beauty_health, sports_outdoor, books_stationery

Return only this JSON format:
{{
    "core_keywords": [],
    "expanded_keywords": [],
    "category": ""
}}

Rules:
- core_keywords: direct meaning of user search
- expanded_keywords: relevant synonyms, brands, related product names
- all words lowercase
- no explanation
- max 10 expanded keywords

Examples:
User search: "phone"
Output:
{{
    "core_keywords": ["phone"],
    "expanded_keywords": ["mobile", "smartphone", "iphone", "samsung", "android", "tablet", "tab"],
    "category": "electronics"
}}

User search: "{searchText}"
""",
        config=types.GenerateContentConfig(responseMimeType="application/json")
            )
    print(response.text)
    ai_data = json.loads(response.text)
    keywords = ai_data.get('core_keywords', [])
    expanded_keywords = ai_data.get('expanded_keywords', [])
    category = ai_data.get('category', '')
    query = Q()
    for keyword in keywords:
        query |= Q(name__icontains=keyword)
        query |= Q(category__icontains=keyword)
        query |= Q(desc__icontains=keyword)

    for keyword in expanded_keywords:
        query |= Q(name__icontains=keyword)
        query |= Q(category__icontains=keyword)
        query |= Q(desc__icontains=keyword)
    queryset = Products.objects.filter(query)[:7]
    serializer = ProductSerializer(queryset, many=True)
    return render(request, 'search_page.html', {'signedIn':request.user.is_authenticated,
                                                'products': serializer.data,
                                                'category': category,
                                                'keywords': ','.join(keywords+expanded_keywords)})
    

class SearchProductsAPIView(generics.ListAPIView):
    serializer_class=ProductSerializer
    pagination_class=LimitOffsetPagination

    def get_queryset(self):
        keywords_text = self.request.GET.get('keywords', '').strip()
        if not keywords_text:
            raise ValidationError({'keywords': 'keywords query parameter is required.'})

        keywords = []
        for keyword in keywords_text.split(','):
            keyword = keyword.strip()
            if keyword:
                keywords.append(keyword)

        if not keywords:
            raise ValidationError({'keywords': 'At least one keyword is required.'})

        query = Q()
        for keyword in keywords:
            query |= Q(name__icontains=keyword)
            query |= Q(category__icontains=keyword)
            query |= Q(desc__icontains=keyword)
        queryset = Products.objects.filter(query)
        return queryset
    


def home_page(request):
    products=Products.objects.all()
    serializer=ProductSerializer(products, many=True)
    LIMIT=6
    product_dict=dict()

    for product in serializer.data:
        if str(product['category']) in product_dict.keys():
            if len(product_dict[str(product['category'])]) < LIMIT:
                product_dict[str(product['category'])].append(product)
        else:
            product_dict[str(product['category'])]=[product]

    return render(request, 'home.html', context={
        'signedIn':request.user.is_authenticated,
        'products':product_dict
    })


class GetProductsByCategoryAPIView(generics.ListAPIView):
    serializer_class=ProductSerializer

    def get_queryset(self):
        category=self.request.GET.get('category', '')
        try:
            offset=int(self.request.GET.get('offset', 0))
        except ValueError:
            raise ValidationError({'offset': 'Offset must be a number.'})

        if offset < 0:
            raise ValidationError({'offset': 'Offset cannot be negative.'})

        start_index=offset
        end_index=offset+6

        query_set=Products.objects.filter(category=category)[start_index: end_index]
        return query_set


def product_page(request, pk):
    product=get_object_or_404(Products, pk=pk)
    serializer=ProductSerializer(product)

    return render(request, 'product_page.html', context={
        'signedIn':request.user.is_authenticated,
        'product': serializer.data,
    })



def cart_page(request):
    return render(request, 'cartPage.html', context= {
        'signedIn':request.user.is_authenticated,
    })


class OrderAPIView(generics.ListCreateAPIView):
    queryset=Orders.objects.all()
    serializer_class=OrderSerializer
    permission_classes = [IsAuthenticated]
    pagination_class = LimitOffsetPagination
    

    def get_queryset(self): 
        query_set = super().get_queryset()
        query_set = query_set.filter(Q(user = self.request.user))
        order_status = self.request.GET.get('order_status', '')
        if order_status:
            status_values = [choice[0] for choice in Orders.OrderStatusChoices.choices]
            if order_status not in status_values:
                raise ValidationError({'order_status': 'Invalid order status.'})
            query_set = query_set.filter(order_status=order_status)
        return query_set.order_by('-created_at')
    

    def perform_create(self, serializer):
        serializer.save(user = self.request.user)


@api_view(['POST'])
def logInUser(request):
    email = request.data.get('email')
    password = request.data.get('password')

    user = authenticate(request, email=email, password=password)
    if user:
        login(request, user)

        return Response({'message':'User Logged In Successfully ✅️'},
                        status=status.HTTP_200_OK)
    else:
        return Response({'message':'Wrong Email Or Password ❌'},
                        status=status.HTTP_400_BAD_REQUEST)
    


def logOutUser(request):
    logout(request)
    page_url=request.META.get('HTTP_REFERER', '/')
    if page_url == 'user-profile-page':
        return redirect(page_url)
    return redirect('home')
    


def create_account_page(request):
    return render(request, 'create_account_page.html', {
        'page_url':request.META.get('HTTP_REFERER', '/')
    })



def create_user(request):
    if request.method != 'POST':
        return redirect('create-account')

    username=(request.POST.get('username') or '').strip()
    email=(request.POST.get('email') or '').strip().lower()
    password=request.POST.get('password') or ''

    if not username or not email or not password:
        return render(request, 'create_account_page.html', {
            'error': 'Please fill all fields.',
            'page_url': request.POST.get('page_url', '/')
        }, status=400)

    if User.objects.filter(email=email).exists():
        return render(request, 'create_account_page.html', {
            'error': 'This email already has an account.',
            'page_url': request.POST.get('page_url', '/')
        }, status=400)

    user = User.objects.create_user(email=email, password=password, first_name=username)
    login(request, user)
    return redirect('/')



def userProfilePage(request):
    if request.user.is_authenticated:
        user = request.user
        userName = user.first_name if user.first_name else f'User {user.pk}'
        userEmail=user.email
        userPassword=user.password
        lastLogin=user.last_login.date()
        dateJoined=user.date_joined.date()
        return render(request, 'user_profile_page.html', {
            'userName':userName,
            'userEmail':userEmail,
            'userPassword':userPassword,
            'lastLogin':lastLogin,
            'dateJoined':dateJoined,
            'signedIn':request.user.is_authenticated,
        })

    return redirect('/')



def loginPage(request):
    page_url=request.META.get('HTTP_REFERER', '/')
    return render(request, 'loginPage.html', {'page_url':page_url, 'signedIn':request.user.is_authenticated})
