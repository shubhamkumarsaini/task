from django.contrib import admin
from .models import *

# @admin.register(Episode)
# class EpisodeAdmin(admin.ModelAdmin):
#     list_display = ('show', 'season', 'episode_number', 'air_date')
#     fieldsets = (
#         (None, {
#             'fields': ('show', 'season', 'episode_number', 'air_date', 'description')
#         }),
#         ('Images', {
#             'fields': ('image1', 'image2', 'image3', 'image4', 'image5', 'image6')
#         }),
#     )

admin.site.register(Genre)
admin.site.register(TVShow)
admin.site.register(Episode)
admin.site.register(DailyGame)
admin.site.register(UserGameHistory)
admin.site.register(UserStatistics)
