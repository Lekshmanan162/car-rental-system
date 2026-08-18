from django.urls import path

from .views import login_api, logout_api, profile_api, register_api

urlpatterns = [
    path("register/", register_api, name="register"),
    path("login/", login_api, name="login"),
    path("logout/", logout_api, name="logout"),
    path("profile/", profile_api, name="profile"),
]
