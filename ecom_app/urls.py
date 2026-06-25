from django.contrib import admin
from django.urls import path
from ecom_app import views
from django.conf import settings
from django.conf.urls.static import static

urlpatterns = [
path('', views.home_page, name='home'),
path('products-by-category', views.GetProductsByCategoryAPIView.as_view(), name='products-by-category'),
path('product-page/<int:pk>', views.product_page, name='product-page'),
path('cart-page', views.cart_page, name='cart_page'),
path('submit-order', views.OrderAPIView.as_view(), name='submit-order'),
path('get-orders', views.OrderAPIView.as_view(), name='get-orders'),
path('log-in', views.logInUser , name='log-in'),
path('log-out', views.logOutUser , name='log-out'),
path('create-account', views.create_account_page, name='create-account'),
path('create-user', views.create_user, name='create-user'),
path('user-profile-page', views.userProfilePage, name='user-profile-page'),
path('login-page', views.loginPage, name='login-page'),
path('search-product', views.searchPageView, name='search-product'),
path('get-more-searched-products', views.SearchProductsAPIView.as_view(), name='get-more-searched-products'),
path('ai-shopping-assistant', views.aiShoppingAssistant, name='ai-shopping-assistant')

] + static(settings.MEDIA_URL,document_root=settings.MEDIA_ROOT)
