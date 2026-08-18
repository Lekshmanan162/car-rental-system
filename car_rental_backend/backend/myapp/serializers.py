from rest_framework import serializers

from .models import Booking, Car


class CarSerializer(serializers.ModelSerializer):
    class Meta:
        model = Car
        fields = [
            "id", "name", "brand", "price", "image", "description",
            "seats", "fuel_type", "transmission", "is_available", "created_at",
        ]


class BookingSerializer(serializers.ModelSerializer):
    car_name = serializers.CharField(source="car.name", read_only=True)
    car_image = serializers.ImageField(source="car.image", read_only=True)
    days = serializers.SerializerMethodField()

    class Meta:
        model = Booking
        fields = [
            "id", "user", "car", "car_name", "car_image",
            "customer_name", "email", "phone",
            "booking_date", "return_date", "days",
            "total_price", "status", "created_at",
        ]
        read_only_fields = ["id", "user", "total_price", "status", "created_at"]

    def get_days(self, obj):
        return obj.days_count()

    def validate(self, data):
        booking_date = data.get("booking_date")
        return_date = data.get("return_date")
        if booking_date and return_date and return_date <= booking_date:
            raise serializers.ValidationError(
                {"return_date": "Return date must be after the booking date."}
            )
        car = data.get("car")
        if car and not car.is_available:
            raise serializers.ValidationError(
                {"car": "This car is currently not available for booking."}
            )
        return data

    def create(self, validated_data):
        car = validated_data["car"]
        days = max((validated_data["return_date"] - validated_data["booking_date"]).days, 1)
        validated_data["total_price"] = days * car.price
        return super().create(validated_data)
