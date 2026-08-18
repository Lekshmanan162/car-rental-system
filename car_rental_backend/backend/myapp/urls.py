from django.urls import path

from .views import BookingCreate, CarDetail, CarList, MyBookings, cancel_booking

urlpatterns = [
    path("cars/", CarList.as_view(), name="car-list"),
    path("cars/<int:pk>/", CarDetail.as_view(), name="car-detail"),
    path("bookings/", BookingCreate.as_view(), name="booking-create"),
    path("bookings/mine/", MyBookings.as_view(), name="my-bookings"),
    path("bookings/<int:pk>/cancel/", cancel_booking, name="booking-cancel"),
]
