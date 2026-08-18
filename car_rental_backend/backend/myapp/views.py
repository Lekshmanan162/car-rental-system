from rest_framework import generics, permissions
from rest_framework.response import Response
from rest_framework.decorators import api_view, permission_classes

from .models import Booking, Car
from .serializers import BookingSerializer, CarSerializer


class CarList(generics.ListAPIView):
    """Public: list all cars. Supports ?available=true to filter."""

    serializer_class = CarSerializer

    def get_queryset(self):
        queryset = Car.objects.all()
        available = self.request.query_params.get("available")
        if available is not None:
            queryset = queryset.filter(is_available=available.lower() == "true")
        return queryset


class CarDetail(generics.RetrieveAPIView):
    queryset = Car.objects.all()
    serializer_class = CarSerializer


class BookingCreate(generics.CreateAPIView):
    """Requires login: creates a booking tied to the current user."""

    queryset = Booking.objects.all()
    serializer_class = BookingSerializer
    permission_classes = [permissions.IsAuthenticated]

    def perform_create(self, serializer):
        serializer.save(user=self.request.user)


class MyBookings(generics.ListAPIView):
    """Requires login: lists the current user's bookings."""

    serializer_class = BookingSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        return Booking.objects.filter(user=self.request.user)


@api_view(["POST"])
@permission_classes([permissions.IsAuthenticated])
def cancel_booking(request, pk):
    try:
        booking = Booking.objects.get(pk=pk, user=request.user)
    except Booking.DoesNotExist:
        return Response({"error": "Booking not found."}, status=404)

    if booking.status in ("cancelled", "completed"):
        return Response({"error": f"Booking already {booking.status}."}, status=400)

    booking.status = "cancelled"
    booking.save()
    return Response(BookingSerializer(booking).data)
