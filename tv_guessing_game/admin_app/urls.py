# admin_api/urls.py
from django.urls import path, include
# from rest_framework.routers import DefaultRouter
from .views import *

# router = DefaultRouter()
# router.register(r'category-of-supply', CategoryOfSupplyViewSet)


urlpatterns = [
    path('', AdminLoginView.as_view(), name='admin-login'),
    path('summary-counts/', SummaryCountsAPI.as_view(), name='summary-counts'),
    path('bannerimage/', BannerImageAPIView.as_view(), name='bannerimage'),
    path('aboutus/', AboutUsAPIView.as_view(), name='aboutus'),
    path('popupinstruction/', PopupInstructionAPIView.as_view(), name='popupinstruction'),
    path('genres/', GenreAPI.as_view(), name='genres'),          
    path('genres/<int:pk>/', GenreAPI.as_view(), name='genre-detail'),  
    path('articlecategory/', ArticleCategoryAPI.as_view(), name='articlecategory'),          
    path('articlecategory/<int:pk>/', ArticleCategoryAPI.as_view(), name='articlecategory-detail'),  
    path('tvshows/', TVShowAPI.as_view(), name='tvshows'),          
    path('tvshows/<int:pk>/', TVShowAPI.as_view(), name='tvshow-detail'),
    path('articles/', ArticleAPI.as_view(), name='articles'),          
    path('articles/<int:pk>/', ArticleAPI.as_view(), name='article-detail'),
    path('episodes/', EpisodeAPI.as_view(), name='episode'),  
    path('episodes/<int:pk>/', EpisodeAPI.as_view(), name='episode-detail'), 
    path('daily-games/', DailyGameAPI.as_view(), name='daily_games'),
    path('daily-games/<int:pk>/', DailyGameAPI.as_view(), name='daily_game_detail'),
]
