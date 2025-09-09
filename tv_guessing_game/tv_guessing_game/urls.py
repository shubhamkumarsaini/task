"""
URL configuration for tv_guessing_game project.

The `urlpatterns` list routes URLs to views. For more information please see:
    https://docs.djangoproject.com/en/5.1/topics/http/urls/
Examples:
Function views
    1. Add an import:  from my_app import views
    2. Add a URL to urlpatterns:  path('', views.home, name='home')
Class-based views
    1. Add an import:  from other_app.views import Home
    2. Add a URL to urlpatterns:  path('', Home.as_view(), name='home')
Including another URLconf
    1. Import the include() function: from django.urls import include, path
    2. Add a URL to urlpatterns:  path('blog/', include('blog.urls'))
"""
from django.contrib import admin
from django.urls import path,include
from django.conf.urls.static import static
from django.conf import settings
from game.views import *

urlpatterns = [
    path('admin/', admin.site.urls),
    path('admin-api/', include('admin_app.urls')),
    path('register/', RegisterView.as_view(), name='register'),
    path('login/', UserLoginView.as_view(), name='login'),
    path('profile/', UserProfileView.as_view(), name='profile'),
    path('logout/', LogoutView.as_view(), name='logout'),
    path('banner-image/', GetImageBannerView.as_view(), name='banner-image'),
    path('about/', GetAboutUsView.as_view(), name='about'),
    path('popupinstruction/', GetPopupInstructionView.as_view(), name='popupinstruction'),
    path('today-episode-images/', TodayEpisodeImagesAPI.as_view(), name='today-episode-images'),
    path('pastday-episode-images/<int:game_id>/', GameDetailAPI.as_view(), name='pastday-episode-images'),
    path('tvshows/titles/', TVShowTitleListAPI.as_view(), name='tvshow-titles'),
    path('past-games/', PastGamesAPI.as_view(), name='past-games'),
] + static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)
