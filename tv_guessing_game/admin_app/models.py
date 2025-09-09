from django.db import models
from game.models import *



class BannerImage(models.Model):
    image = models.ImageField(upload_to='banner_images/', blank=False, null=False)
    url = models.URLField(blank=True, null=True)  # Add URL field to store the hyperlink

    def __str__(self):
        return f"Banner Image {self.id}"

class Genre(models.Model):
    name = models.CharField(max_length=100, unique=True)

    def __str__(self):
        return self.name

class TVShow(models.Model):
    title = models.CharField(max_length=200, unique=True)
    description = models.TextField(blank=True, null=True)
    genre = models.ForeignKey(Genre, on_delete=models.SET_NULL, null=True, related_name='tv_shows')
    air_date = models.DateField(blank=True, null=True)

    def __str__(self):
        return self.title


class Episode(models.Model):
    show = models.ForeignKey(TVShow, on_delete=models.CASCADE, related_name='episodes')
    season = models.IntegerField()
    episode_number = models.IntegerField()
    air_date = models.DateField(blank=True, null=True)
    image1 = models.ImageField(upload_to='episode_images/',blank=True, null=True)
    image2 = models.ImageField(upload_to='episode_images/',blank=True, null=True)
    image3 = models.ImageField(upload_to='episode_images/',blank=True, null=True)
    image4 = models.ImageField(upload_to='episode_images/',blank=True, null=True)
    image5 = models.ImageField(upload_to='episode_images/',blank=True, null=True)
    image6 = models.ImageField(upload_to='episode_images/',blank=True, null=True)

    def __str__(self):
        return f"{self.show.title} - Season {self.season}, Episode {self.episode_number}"


# class EpisodeImage(models.Model):
#     episode = models.ForeignKey(Episode, on_delete=models.CASCADE, related_name='images')
#     image = models.ImageField(upload_to='episode_images/')
#     order = models.IntegerField(help_text="Order of appearance for guessing (1 to 6)")

#     def __str__(self):
#         return f"Image for {self.episode} (Order {self.order})"


class DailyGame(models.Model):
    date = models.DateField(unique=True)
    episode = models.ForeignKey(Episode, on_delete=models.CASCADE, related_name='daily_games')

    def __str__(self):
        return f"Game for {self.date}"


class UserGameHistory(models.Model):
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='game_history')
    game = models.ForeignKey(DailyGame, on_delete=models.CASCADE, related_name='user_histories')
    guesses = models.IntegerField(default=0)
    completed = models.BooleanField(default=False)
    correct_guess = models.BooleanField(default=False)

    def __str__(self):
        return f"History of {self.user.username} for {self.game}"


class UserStatistics(models.Model):
    user = models.OneToOneField(User, on_delete=models.CASCADE, related_name='statistics')
    total_games_played = models.IntegerField(default=0)
    total_correct_guesses = models.IntegerField(default=0)
    win_streak = models.IntegerField(default=0)
    highest_win_streak = models.IntegerField(default=0)

    def __str__(self):
        return f"Stats for {self.user.username}"
    


class Score(models.Model):
    uuid = models.CharField(max_length=255)
    episode_id = models.IntegerField()
    attempts = models.IntegerField()
    created_at = models.DateTimeField(auto_now_add=True)

    
class AboutUs(models.Model):
    page_title = models.CharField(max_length=255, default="About Us")
    title = models.CharField(max_length=255)
    introduction = models.TextField()
    history = models.TextField()
    bell_bottom_quote = models.TextField()
    mission_statement = models.TextField()
    image = models.ImageField(upload_to='about_us/', blank=True, null=True)
    hadding = models.CharField(max_length=255)
    description = models.TextField()
    mike_f_image = models.ImageField(upload_to='about_us/mike_f', null=True, blank=True)
    mike_f_name = models.CharField(max_length=100, blank=True, null=True)
    mike_f_role = models.CharField(max_length=255, blank=True, null=True)
    mike_f_introduction = models.TextField(blank=True, null=True)
    mike_f_history = models.TextField(blank=True, null=True)
    mike_f_bell_bottom_quote = models.TextField(blank=True, null=True)
    mike_s_image = models.ImageField(upload_to='about_us/mike_s', null=True, blank=True)
    mike_s_name = models.CharField(max_length=100, blank=True, null=True)
    mike_s_role = models.CharField(max_length=255, blank=True, null=True)
    mike_s_introduction = models.TextField(blank=True, null=True)
    mike_s_history = models.TextField(blank=True, null=True)
    mike_s_bell_bottom_quote = models.TextField(blank=True, null=True)

    def __str__(self):
        return self.page_title     


class ArticleCategory(models.Model):
    name = models.CharField(max_length=100, unique=True)

    def __str__(self):
        return self.name


class Article(models.Model):
    title = models.CharField(max_length=250)
    content = models.TextField()
    category = models.ForeignKey(
        ArticleCategory, on_delete=models.SET_NULL, null=True, related_name="articles"
    )
    image = models.ImageField(upload_to="articles/images/")
    publication_date = models.DateField(auto_now_add=True)

    def __str__(self):
        return self.title

class PopupInstruction(models.Model):
    title = models.CharField(max_length=255, help_text="Title of the popup")
    content = models.TextField(help_text="Content to be displayed in the popup")
    

    def __str__(self):
        return self.title

# class Author(models.Model):
#     name = models.CharField(max_length=100)
#     profile_image = models.ImageField(upload_to='authors/', null=True, blank=True)
#     bio = models.TextField(blank=True, null=True)
#     final_thought = models.TextField(blank=True, null=True)

#     def __str__(self):
#         return self.name


# class Article(models.Model):
#     title = models.CharField(max_length=255)
#     content = models.TextField()
#     main_image = models.ImageField(upload_to='articles/', null=True, blank=True)
#     category = models.ForeignKey(
#         ArticleCategory, on_delete=models.SET_NULL, null=True, related_name="articles"
#     )
#     author = models.ForeignKey(Author, on_delete=models.CASCADE, related_name='articles')
#     publication_date = models.DateField(auto_now_add=True)

#     def __str__(self):
#         return self.title


# class ArticleVideo(models.Model):
#     article = models.ForeignKey(Article, on_delete=models.CASCADE, related_name='videos')
#     title = models.CharField(max_length=255)
#     video_file = models.FileField(upload_to='videos/')
#     description1 = models.TextField(blank=True, null=True)
#     description2 = models.TextField(blank=True, null=True)

#     def __str__(self):
#         return self.title


# class RecentPost(models.Model):
#     title = models.CharField(max_length=255)
#     article = models.OneToOneField(Article, on_delete=models.CASCADE, related_name='recent_post')
#     created_at = models.DateField(auto_now_add=True)

#     def __str__(self):
#         return self.title