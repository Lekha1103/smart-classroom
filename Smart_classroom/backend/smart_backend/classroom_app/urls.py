from django.urls import path
from . import views

urlpatterns = [
    path('login/', views.login),
    path('create-quiz/', views.create_quiz),
    path('get-quiz/', views.get_quiz),
    path('submit-quiz/', views.submit_quiz),
    path('analytics/', views.analytics),
    path('create-poll/', views.create_poll),
path('get-poll/', views.get_poll),
path('get-results/', views.get_results),
]