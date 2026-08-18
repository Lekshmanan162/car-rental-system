from django.contrib import admin

from .models import Booking, Car


@admin.register(Car)
class CarAdmin(admin.ModelAdmin):
    list_display = ("name", "brand", "price", "seats", "fuel_type", "transmission", "is_available")
    list_filter = ("is_available", "fuel_type", "transmission")
    search_fields = ("name", "brand")


@admin.register(Booking)
class BookingAdmin(admin.ModelAdmin):
    list_display = ("customer_name", "car", "booking_date", "return_date", "total_price", "status")
    list_filter = ("status",)
    search_fields = ("customer_name", "email", "phone")
