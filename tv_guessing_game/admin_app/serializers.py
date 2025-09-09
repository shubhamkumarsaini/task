from rest_framework import serializers
from game.models import  *
from .models import  *



class AdminLoginSerializer(serializers.Serializer):
    email = serializers.EmailField()
    password = serializers.CharField(write_only=True, style={'input_type': 'password'})

    
class EpisodeSummarySerializer(serializers.ModelSerializer):
    show_title = serializers.CharField(source='show.title', read_only=True)

    class Meta:
        model = Episode
        fields = ['id', 'show', 'show_title', 'season', 'episode_number', 'air_date']


class BannerImageSerializer(serializers.ModelSerializer):
    image = serializers.ImageField(use_url=True) 
    class Meta:
        model = BannerImage
        fields = ['id', 'image', 'url']


class AboutUsSerializer(serializers.ModelSerializer):
    # Image field for the main image
    image = serializers.ImageField(use_url=True) 
    
    # Image field for Mike F
    mike_f_image = serializers.ImageField(use_url=True, required=False)
    
    # Image field for Mike S
    mike_s_image = serializers.ImageField(use_url=True, required=False)

    class Meta:
        model = AboutUs
        fields = [
            'id', 'page_title', 'title','introduction','history','bell_bottom_quote','mission_statement','image', 'hadding',
            'description', 'mike_f_name', 'mike_f_role','mike_f_introduction','mike_f_history','mike_f_bell_bottom_quote',
            'mike_f_image', 'mike_s_name', 'mike_s_role','mike_s_introduction','mike_s_history','mike_s_bell_bottom_quote','mike_s_image',
        ]


class ArticleSerializer(serializers.ModelSerializer):
    image = serializers.ImageField(use_url=True) 
    class Meta:
        model = Article
        fields = ['id', 'title', 'content', 'category', 'image', 'publication_date']

class ArticleCategorySerializer(serializers.ModelSerializer):
    class Meta:
        model = ArticleCategory
        fields = ['id', 'name'] 


class PopupInstructionSerializer(serializers.ModelSerializer):
    class Meta:
        model = PopupInstruction
        fields = ['id', 'title', 'content'] 


class GenreSerializer(serializers.ModelSerializer):
    class Meta:
        model = Genre
        fields = ['id', 'name'] 




class TVShowSerializer(serializers.ModelSerializer):
    genre_name = serializers.CharField(source='genre.name', read_only=True)  # To show genre name in responses

    class Meta:
        model = TVShow
        fields = ['id', 'title', 'description', 'genre', 'genre_name', 'air_date']        

class EpisodeSerializer(serializers.ModelSerializer):
    show_title = serializers.CharField(source='show.title', read_only=True)  # Include TVShow title in response
    # image1_url = serializers.SerializerMethodField()
    # image2_url = serializers.SerializerMethodField()
    # image3_url = serializers.SerializerMethodField()
    # image4_url = serializers.SerializerMethodField()
    # image5_url = serializers.SerializerMethodField()
    # image6_url = serializers.SerializerMethodField()

    class Meta:
        model = Episode
        # fields = ['id', 'show', 'show_title', 'season', 'episode_number', 'air_date',
        #           'image1', 'image1_url', 'image2', 'image2_url', 'image3', 'image3_url',
        #           'image4', 'image4_url', 'image5', 'image5_url', 'image6', 'image6_url']
        fields = ['id', 'show', 'show_title', 'season', 'episode_number', 'air_date',
                  'image1', 'image2', 'image3',
                  'image4', 'image5', 'image6']

    def get_image_url(self, image_field):
        request = self.context.get('request')
        if image_field and request:
            return request.build_absolute_uri(image_field.url)
        return None

    def get_image1_url(self, obj):
        return self.get_image_url(obj.image1)

    def get_image2_url(self, obj):
        return self.get_image_url(obj.image2)

    def get_image3_url(self, obj):
        return self.get_image_url(obj.image3)

    def get_image4_url(self, obj):
        return self.get_image_url(obj.image4)

    def get_image5_url(self, obj):
        return self.get_image_url(obj.image5)

    def get_image6_url(self, obj):
        return self.get_image_url(obj.image6)



# class EpisodeSerializer(serializers.ModelSerializer):
#     show_title = serializers.CharField(source='show.title', read_only=True)  # Include TVShow title in response

#     class Meta:
#         model = Episode
#         fields = ['id', 'show', 'show_title', 'season', 'episode_number', 'air_date', 'image1', 'image2', 'image3', 'image4', 'image5', 'image6']

class DailyGameSerializer(serializers.ModelSerializer):
    episode_title = serializers.CharField(source='episode.show.title', read_only=True)
    season = serializers.IntegerField(source='episode.season', read_only=True)
    episode_number = serializers.IntegerField(source='episode.episode_number', read_only=True)

    class Meta:
        model = DailyGame
        fields = ['id', 'date', 'episode','episode_title','season','episode_number',]        

