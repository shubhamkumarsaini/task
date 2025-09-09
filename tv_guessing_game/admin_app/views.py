from rest_framework import viewsets,generics, status
from game.models import  *
from .models import  *
from .serializers import  *
from rest_framework.views import APIView
from rest_framework_simplejwt.tokens import RefreshToken
from rest_framework.permissions import IsAdminUser
from rest_framework.pagination import PageNumberPagination
from django.contrib.auth import authenticate
from rest_framework.permissions import AllowAny
from rest_framework.response import Response
from django.shortcuts import get_object_or_404



class AdminLoginView(generics.GenericAPIView):
    serializer_class = AdminLoginSerializer

    def post(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        user = authenticate(email=serializer.validated_data['email'], password=serializer.validated_data['password'])
        if user is not None and user.is_superuser:
            refresh = RefreshToken.for_user(user)
            return Response({
                'role' : 'superuser',
                'refresh': str(refresh),
                'access': str(refresh.access_token),
            })
        return Response({"error": "Invalid Credentials"}, status=status.HTTP_401_UNAUTHORIZED)

class UserPagination(PageNumberPagination):
    page_size = 4

class BannerImageAPIView(APIView):
    queryset = BannerImage.objects.all()
    # permission_classes = [IsAdminUser]
    serializer_class = BannerImageSerializer

    def get(self, request):
        try:
            bannerimage = BannerImage.objects.get(pk=1)
            serializer = BannerImageSerializer(bannerimage, context={"request": request})  # Pass request context
            return Response(serializer.data, status=status.HTTP_200_OK)
        except BannerImage.DoesNotExist:
            return Response({"detail": "BannerImage not found."}, status=status.HTTP_404_NOT_FOUND)

    def put(self, request):
        try:
            # Ensure you're updating only the first banner image
            bannerimage, created = BannerImage.objects.get_or_create(pk=1)
            serializer = BannerImageSerializer(bannerimage, data=request.data, partial=True)
        except BannerImage.DoesNotExist:
            return Response({"detail": "BannerImage not found."}, status=status.HTTP_404_NOT_FOUND)

        if serializer.is_valid():
            serializer.save()  # Saves the updated banner image
            return Response(serializer.data, status=status.HTTP_200_OK)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
    

class AboutUsAPIView(APIView):
    queryset = AboutUs.objects.all()
    # permission_classes = [IsAdminUser]
    serializer_class = AboutUsSerializer

    def get(self, request):
        try:
            aboutus = AboutUs.objects.get(pk=1)
            serializer = AboutUsSerializer(aboutus, context={"request": request})  # Pass request context
            return Response(serializer.data, status=status.HTTP_200_OK)
        except AboutUs.DoesNotExist:
            return Response({"detail": "AboutUs not found."}, status=status.HTTP_404_NOT_FOUND)

    def put(self, request):
        try:
            # Ensure you're updating only the first AboutUs
            aboutus, created = AboutUs.objects.get_or_create(pk=1)
            serializer = AboutUsSerializer(aboutus, data=request.data, partial=True)
        except AboutUs.DoesNotExist:
            return Response({"detail": "AboutUs not found."}, status=status.HTTP_404_NOT_FOUND)

        if serializer.is_valid():
            serializer.save()  # Saves the updated AboutUs
            return Response(serializer.data, status=status.HTTP_200_OK)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)    

class ArticleCategoryAPI(APIView):
    queryset = ArticleCategory.objects.all()
    # permission_classes = [IsAdminUser]
    serializer_class = ArticleCategorySerializer
    def get(self, request, pk=None):
        if pk:
            try:
                articlecategory = ArticleCategory.objects.get(pk=pk)
                serializer = ArticleCategorySerializer(articlecategory)
                return Response(serializer.data, status=status.HTTP_200_OK)
            except ArticleCategory.DoesNotExist:
                return Response({"error": "ArticleCategory not found"}, status=status.HTTP_404_NOT_FOUND)
        else:
            articlecategorys = ArticleCategory.objects.all()
            serializer = ArticleCategorySerializer(articlecategorys, many=True)
            return Response(serializer.data, status=status.HTTP_200_OK)

    def post(self, request):
        serializer = ArticleCategorySerializer(data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

    def put(self, request, pk=None):
        try:
            articlecategory = ArticleCategory.objects.get(pk=pk)
        except ArticleCategory.DoesNotExist:
            return Response({"error": "ArticleCategory not found"}, status=status.HTTP_404_NOT_FOUND)

        serializer = ArticleCategorySerializer(articlecategory, data=request.data, partial=True)  # Use partial=True for partial updates
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data, status=status.HTTP_200_OK)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

    def delete(self, request, pk=None):
        """
        Delete an existing ArticleCategory.
        """
        try:
            articlecategory = ArticleCategory.objects.get(pk=pk)
            articlecategory.delete()
            return Response({"message": "ArticleCategory deleted successfully"}, status=status.HTTP_204_NO_CONTENT)
        except ArticleCategory.DoesNotExist:
            return Response({"error": "ArticleCategory not found"}, status=status.HTTP_404_NOT_FOUND)

class GenreAPI(APIView):
    queryset = Genre.objects.all()
    # permission_classes = [IsAdminUser]
    serializer_class = GenreSerializer
    def get(self, request, pk=None):
        """
        Retrieve a list of genres or a specific genre by ID.
        """
        if pk:
            try:
                genre = Genre.objects.get(pk=pk)
                serializer = GenreSerializer(genre)
                return Response(serializer.data, status=status.HTTP_200_OK)
            except Genre.DoesNotExist:
                return Response({"error": "Genre not found"}, status=status.HTTP_404_NOT_FOUND)
        else:
            genres = Genre.objects.all()
            serializer = GenreSerializer(genres, many=True)
            return Response(serializer.data, status=status.HTTP_200_OK)

    def post(self, request):
        """
        Create a new genre.
        """
        serializer = GenreSerializer(data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

    def put(self, request, pk=None):
        """
        Update an existing genre.
        """
        try:
            genre = Genre.objects.get(pk=pk)
        except Genre.DoesNotExist:
            return Response({"error": "Genre not found"}, status=status.HTTP_404_NOT_FOUND)

        serializer = GenreSerializer(genre, data=request.data, partial=True)  # Use partial=True for partial updates
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data, status=status.HTTP_200_OK)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

    def delete(self, request, pk=None):
        """
        Delete an existing genre.
        """
        try:
            genre = Genre.objects.get(pk=pk)
            genre.delete()
            return Response({"message": "Genre deleted successfully"}, status=status.HTTP_204_NO_CONTENT)
        except Genre.DoesNotExist:
            return Response({"error": "Genre not found"}, status=status.HTTP_404_NOT_FOUND)
        


class TVShowAPI(APIView):
    queryset = TVShow.objects.all()
    # permission_classes = [IsAdminUser]
    pagination_class = UserPagination
    serializer_class = TVShowSerializer
    def get(self, request, pk=None):
        """
        Retrieve a list of TV shows or a specific TV show by ID.
        """
        if pk:
            try:
                tv_show = TVShow.objects.get(pk=pk)
                serializer = TVShowSerializer(tv_show)
                return Response(serializer.data, status=status.HTTP_200_OK)
            except TVShow.DoesNotExist:
                return Response({"error": "TV Show not found"}, status=status.HTTP_404_NOT_FOUND)
        else:
            tv_shows = TVShow.objects.all().order_by('-id')
            serializer = TVShowSerializer(tv_shows, many=True)
            return Response(serializer.data, status=status.HTTP_200_OK)

    def post(self, request):
        """
        Create a new TV show.
        """
        serializer = TVShowSerializer(data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

    def put(self, request, pk=None):
        """
        Update an existing TV show.
        """
        try:
            tv_show = TVShow.objects.get(pk=pk)
        except TVShow.DoesNotExist:
            return Response({"error": "TV Show not found"}, status=status.HTTP_404_NOT_FOUND)

        serializer = TVShowSerializer(tv_show, data=request.data, partial=True)  # Use partial=True for partial updates
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data, status=status.HTTP_200_OK)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
    

    def delete(self, request, pk=None):
        """
        Delete an existing TV show.
        """
        try:
            tv_show = TVShow.objects.get(pk=pk)
            tv_show.delete()
            return Response({"message": "TV Show deleted successfully"}, status=status.HTTP_204_NO_CONTENT)
        except TVShow.DoesNotExist:
            return Response({"error": "TV Show not found"}, status=status.HTTP_404_NOT_FOUND) 



class EpisodeAPI(APIView):
    queryset = Episode.objects.all()
    # permission_classes = [IsAdminUser]
    serializer_class = EpisodeSerializer
    pagination_class = UserPagination
    def get(self, request, pk=None):
        """
        Retrieve all episodes or a specific episode by ID.
        """
        if pk:
            try:
                episode = Episode.objects.get(pk=pk)
                serializer = EpisodeSerializer(episode, context={'request': request})
                return Response(serializer.data, status=status.HTTP_200_OK)
            except Episode.DoesNotExist:
                return Response({"error": "Episode not found"}, status=status.HTTP_404_NOT_FOUND)
        else:
            episodes = Episode.objects.all().order_by('-id')
            serializer = EpisodeSerializer(episodes, many=True, context={'request': request})
            return Response(serializer.data, status=status.HTTP_200_OK)

    def post(self, request):
        """
        Create a new episode.
        """
        serializer = EpisodeSerializer(data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

    def put(self, request, pk=None):
        """
        Update an existing episode.
        """
        try:
            episode = Episode.objects.get(pk=pk)
        except Episode.DoesNotExist:
            return Response({"error": "Episode not found"}, status=status.HTTP_404_NOT_FOUND)

        serializer = EpisodeSerializer(episode, data=request.data, partial=True)  # Use partial=True for partial updates
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data, status=status.HTTP_200_OK)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

    def delete(self, request, pk=None):
        """
        Delete an existing episode.
        """
        try:
            episode = Episode.objects.get(pk=pk)
            episode.delete()
            return Response({"message": "Episode deleted successfully"}, status=status.HTTP_204_NO_CONTENT)
        except Episode.DoesNotExist:
            return Response({"error": "Episode not found"}, status=status.HTTP_404_NOT_FOUND)
        

class DailyGameAPI(APIView):
    queryset = DailyGame.objects.all()
    # permission_classes = [IsAdminUser]
    serializer_class = DailyGameSerializer
    pagination_class = UserPagination
    def get(self, request, pk=None):
        """
        Retrieve all DailyGames or a specific one by ID.
        """
        if pk:
            try:
                daily_game = DailyGame.objects.get(pk=pk)
                serializer = DailyGameSerializer(daily_game)
                return Response(serializer.data, status=status.HTTP_200_OK)
            except DailyGame.DoesNotExist:
                return Response({"error": "DailyGame not found"}, status=status.HTTP_404_NOT_FOUND)
        else:
            daily_games = DailyGame.objects.all().order_by('-date')
            serializer = DailyGameSerializer(daily_games, many=True)
            return Response(serializer.data, status=status.HTTP_200_OK)

    def post(self, request):
        """
        Create a new DailyGame.
        """
        serializer = DailyGameSerializer(data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

    def put(self, request, pk=None):
        """
        Update an existing DailyGame by ID.
        """
        try:
            daily_game = DailyGame.objects.get(pk=pk)
        except DailyGame.DoesNotExist:
            return Response({"error": "DailyGame not found"}, status=status.HTTP_404_NOT_FOUND)

        # Use partial=True to allow partial updates
        serializer = DailyGameSerializer(daily_game, data=request.data, partial=True)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data, status=status.HTTP_200_OK)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

    def delete(self, request, pk):
        """
        Delete a DailyGame by ID.
        """
        try:
            daily_game = DailyGame.objects.get(pk=pk)
            daily_game.delete()
            return Response({"message": "DailyGame deleted successfully"}, status=status.HTTP_204_NO_CONTENT)
        except DailyGame.DoesNotExist:
            return Response({"error": "DailyGame not found"}, status=status.HTTP_404_NOT_FOUND)
        

class SummaryCountsAPI(APIView):
    def get(self, request):
        try:
            total_genres = Genre.objects.count()
            total_tv_shows = TVShow.objects.count()
            total_episodes = Episode.objects.count()
            total_games = DailyGame.objects.count()

            # Retrieve all episodes excluding image fields
            episodes = Episode.objects.all().order_by('-id')
            serializer = EpisodeSummarySerializer(episodes, many=True)

            data = {
                "total_genres": total_genres,
                "total_tv_shows": total_tv_shows,
                "total_episodes": total_episodes,
                "total_games": total_games,
                "episodes": serializer.data,  # Serialized episode data
            }

            return Response(data, status=status.HTTP_200_OK)
        except Exception as e:
            return Response(
                {"error": f"An error occurred: {str(e)}"},
                status=status.HTTP_500_INTERNAL_SERVER_ERROR
            )
        


class ArticleAPI(APIView):
    queryset = Article.objects.all()
    # permission_classes = [IsAdminUser]
    pagination_class = UserPagination
    serializer_class = ArticleSerializer
    def get(self, request, pk=None):
        """
        Retrieve a list of Articles or a specific Article by ID.
        """
        if pk:
            try:
                article = Article.objects.get(pk=pk)
                serializer = ArticleSerializer(article, context={"request": request})
                return Response(serializer.data, status=status.HTTP_200_OK)
            except Article.DoesNotExist:
                return Response({"error": "Article not found"}, status=status.HTTP_404_NOT_FOUND)
        else:
            articles = Article.objects.all().order_by('-id')
            serializer = ArticleSerializer(articles, many=True, context={"request": request})
            return Response(serializer.data, status=status.HTTP_200_OK)

    def post(self, request):
        """
        Create a new Article.
        """
        serializer = ArticleSerializer(data=request.data, context={"request": request})
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

    def put(self, request, pk=None):
        """
        Update an existing Article.
        """
        try:
            article = Article.objects.get(pk=pk)
        except Article.DoesNotExist:
            return Response({"error": "Article not found"}, status=status.HTTP_404_NOT_FOUND)

        serializer = ArticleSerializer(article, data=request.data, partial=True)  # Use partial=True for partial updates
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data, status=status.HTTP_200_OK)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
    

    def delete(self, request, pk=None):
        """
        Delete an existing Article.
        """
        try:
            article = Article.objects.get(pk=pk)
            article.delete()
            return Response({"message": "Article deleted successfully"}, status=status.HTTP_204_NO_CONTENT)
        except Article.DoesNotExist:
            return Response({"error": "Article not found"}, status=status.HTTP_404_NOT_FOUND)         
        

class PopupInstructionAPIView(APIView):
    queryset = PopupInstruction.objects.all()
    # permission_classes = [IsAdminUser]
    serializer_class = PopupInstructionSerializer

    def get(self, request):
        try:
            popupinstruction = PopupInstruction.objects.get(pk=1)
            serializer = PopupInstructionSerializer(popupinstruction)  # Pass request context
            return Response(serializer.data, status=status.HTTP_200_OK)
        except PopupInstruction.DoesNotExist:
            return Response({"detail": "PopupInstruction not found."}, status=status.HTTP_404_NOT_FOUND)

    def put(self, request):
        try:
            # Ensure you're updating only the first PopupInstruction
            popupinstruction, created = PopupInstruction.objects.get_or_create(pk=1)
            serializer = PopupInstructionSerializer(popupinstruction, data=request.data, partial=True)
        except PopupInstruction.DoesNotExist:
            return Response({"detail": "PopupInstruction not found."}, status=status.HTTP_404_NOT_FOUND)

        if serializer.is_valid():
            serializer.save()  # Saves the updated AboutUs
            return Response(serializer.data, status=status.HTTP_200_OK)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)          