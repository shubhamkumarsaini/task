from rest_framework import generics # pyright: ignore[reportMissingImports]
from django.core.mail import send_mail
from django.conf import settings
from django.shortcuts import get_object_or_404
from rest_framework.permissions import IsAuthenticated
from django.utils.crypto import get_random_string
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework_simplejwt.tokens import RefreshToken
from django.http import JsonResponse
from rest_framework import status
# from rest_framework_simplejwt.tokens import RefreshToken
from .serializers import *
from admin_app.serializers import BannerImageSerializer,AboutUsSerializer,PopupInstructionSerializer
from .models import User
from admin_app.models import *
from rest_framework.decorators import api_view
from datetime import date



# Create your views here.
class RegisterView(generics.CreateAPIView):
    serializer_class = RegistrationSerializer

    def post(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response({'message': 'User registered successfully'}, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

class UserLoginView(generics.GenericAPIView):
    serializer_class = UserLoginSerializer

    def post(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        email = serializer.validated_data['email']
        user = User.objects.get(email=email)
        refresh = RefreshToken.for_user(user)
        return Response({
            'access': str(refresh.access_token),
            'refresh': str(refresh),
        })

class UserProfileView(generics.RetrieveUpdateAPIView):
    serializer_class = UserProfileSerializer

    def get_object(self):
        return self.request.user

    def get(self, request, *args, **kwargs):
        serializer = self.get_serializer(self.get_object())
        return Response(serializer.data)

    def put(self, request, *args, **kwargs):
        serializer = self.get_serializer(self.get_object(), data=request.data, partial=True)
        serializer.is_valid(raise_exception=True)
        self.perform_update(serializer)

        # Include success message in the response
        return Response({
            'success': True,
            'message': 'Profile updated successfully',
            'data': serializer.data
        })
    
class LogoutView(APIView):
    permission_classes = [IsAuthenticated]

    def post(self, request):
        try:
            refresh_token = request.data.get("refresh")
            token = RefreshToken(refresh_token)
            token.blacklist()  # refresh token ko blacklist kar diya
            return Response({"message": "Logout successful"}, status=status.HTTP_205_RESET_CONTENT)
        except Exception as e:
            return Response({"error": "Invalid token"}, status=status.HTTP_400_BAD_REQUEST)


class TodayEpisodeImagesAPI(APIView):
    def get(self, request):
        """
        Retrieve episode images for today's date.
        """
        today = date.today()
        try:
            
            # Filter today's game
            daily_game = DailyGame.objects.get(date=today)
                
            # Get the episode for today's game
            episode = daily_game.episode

            # Collect all available images from the episode
            images = []
            for i in range(1, 7):  # Loop through image1 to image6
                image_field = getattr(episode, f'image{i}')
                if image_field:  # Check if the image field is not empty
                    images.append({
                        'id': i,
                        'daily_game_id': daily_game.id,
                        'episode': episode.id,
                        'episode_title': episode.show.title,
                        'season': episode.season,
                        'episode_number': episode.episode_number,
                        'image': request.build_absolute_uri(image_field.url),
                        'order': i,
                    })

            return Response(images, status=status.HTTP_200_OK)
        except DailyGame.DoesNotExist:
            return Response({"error": "No game found for today"}, status=status.HTTP_404_NOT_FOUND)

class TVShowTitleListAPI(APIView):
    def get(self, request):
        """
        Retrieve a list of TV show titles.
        """
        tv_shows = TVShow.objects.all()
        serializer = TVShowTitleSerializer(tv_shows, many=True)
        return Response(serializer.data, status=status.HTTP_200_OK)

class PastGamesAPI(APIView):
    def get(self, request):
        """
        Retrieve past games, excluding today's and future games.
        """
        today = date.today()
        past_games = DailyGame.objects.filter(date__lt=today).order_by('-date')  # Fetch past games
        serializer = DailyGameSerializer(past_games, many=True)
        return Response(serializer.data, status=status.HTTP_200_OK)


class GameDetailAPI(APIView):
    def get(self, request, game_id):
        """
        Retrieve details of a specific game by ID.
        """
        try:
            # Fetch the game by ID
            game = get_object_or_404(DailyGame, id=game_id)
            episode = game.episode

            # Collect images associated with the episode
            images = []
            for i in range(1, 7):  # Loop through image1 to image6
                image_field = getattr(episode, f'image{i}', None)
                if image_field:  # Check if the image field is not empty
                    images.append({
                        'id': i,
                        'game_id': game.id,
                        'episode': episode.id,
                        'episode_title': episode.show.title,
                        'season': episode.season,
                        'episode_number': episode.episode_number,
                        'image': request.build_absolute_uri(image_field.url),
                        'order': i,
                    })
                
            return Response(images, status=status.HTTP_200_OK)
            # return Response(game_data, status=status.HTTP_200_OK)
        except DailyGame.DoesNotExist:
            return Response({"error": "Game not found"}, status=status.HTTP_404_NOT_FOUND)
        

class GetImageBannerView(APIView):
    def get(self, request):
        try:
            banner_image = BannerImage.objects.first()  # Fetch the first banner
            if not banner_image:
                return Response({"detail": "No BannerImage found."}, status=status.HTTP_404_NOT_FOUND)
            
            serializer = BannerImageSerializer(banner_image, context={"request": request})
            return Response(serializer.data, status=status.HTTP_200_OK)
        except Exception as e:
            return Response({"error": str(e)}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)   

class GetAboutUsView(APIView):
    def get(self, request):
        try:
            aboutus = AboutUs.objects.first() 
            if not aboutus:
                return Response({"detail": "No AboutUs found."}, status=status.HTTP_404_NOT_FOUND)
            
            serializer = AboutUsSerializer(aboutus, context={"request": request})
            return Response(serializer.data, status=status.HTTP_200_OK)
        except Exception as e:
            return Response({"error": str(e)}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)              
        

class GetPopupInstructionView(APIView):
    def get(self, request):
        try:
            popupinstruction = PopupInstruction.objects.first() 
            if not popupinstruction:
                return Response({"detail": "No PopupInstruction found."}, status=status.HTTP_404_NOT_FOUND)
            
            serializer = PopupInstructionSerializer(popupinstruction, context={"request": request})
            return Response(serializer.data, status=status.HTTP_200_OK)
        except Exception as e:
            return Response({"error": str(e)}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)            
        
class ShareTextAPIView(APIView):
    def post(self, request, *args, **kwargs):
        # Extract the shareText from the request
        share_text = request.data.get("shareText", "")
        if not share_text:
            return Response({"error": "No shareText provided"}, status=status.HTTP_400_BAD_REQUEST)

        # You can process the shareText here if needed
        return Response({"shareText": share_text}, status=status.HTTP_200_OK)        