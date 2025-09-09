from rest_framework import serializers
from .models import *
from admin_app.models import *
from django.contrib.auth import authenticate




class RegistrationSerializer(serializers.ModelSerializer):
    password2 = serializers.CharField(write_only=True)

    class Meta:
        model = User
        fields = ('full_name', 'email', 'password', 'password2')
        extra_kwargs = {
            'password': {'write_only': True},
        }

    def validate(self, data):
        if data['password'] != data['password2']:
            raise serializers.ValidationError({'password': 'Passwords must match.'})
        return data

    def create(self, validated_data):
        # Create and return a new user instance
        user = User.objects.create_user(
            email=validated_data['email'],
            full_name=validated_data['full_name'],
            password=validated_data['password']
        )
        return user

class UserLoginSerializer(serializers.Serializer):
    email = serializers.EmailField()
    password = serializers.CharField(write_only=True)

    def validate(self, data):
        user = authenticate(email=data['email'], password=data['password'])
        if user is None:
            raise serializers.ValidationError("Invalid credentials")
        return data

class UserProfileSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ['full_name', 'email']



class EpisodeImageSerializer(serializers.Serializer):
    id = serializers.IntegerField()
    episode = serializers.IntegerField()
    episode_title = serializers.CharField()
    season = serializers.IntegerField()
    episode_number = serializers.IntegerField()
    image = serializers.URLField()
    order = serializers.IntegerField()



class TVShowTitleSerializer(serializers.ModelSerializer):
    class Meta:
        model = TVShow
        fields = ['id', 'title']

class DailyGameSerializer(serializers.ModelSerializer):
    class Meta:
        model = DailyGame
        fields = ['id', 'date', 'episode']    

class GameDetailSerializer(serializers.Serializer):
    id = serializers.IntegerField()
    episode = serializers.IntegerField()
    episode_title = serializers.CharField()
    season = serializers.IntegerField()
    episode_number = serializers.IntegerField()
    images = serializers.ListField(child=serializers.URLField())
    game_date = serializers.DateField()
    show_title = serializers.CharField()              