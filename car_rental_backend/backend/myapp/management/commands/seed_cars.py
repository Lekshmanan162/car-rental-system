from django.core.management.base import BaseCommand

from myapp.models import Car

SAMPLE_CARS = [
    {"name": "Mahindra XUV 700", "brand": "Mahindra", "price": 5000, "seats": 7, "fuel_type": "diesel", "description": "Spacious 7-seater SUV, great for family trips."},
    {"name": "Hyundai Creta", "brand": "Hyundai", "price": 4500, "seats": 5, "fuel_type": "petrol", "description": "Compact SUV with modern features and comfort."},
    {"name": "Maruti Swift", "brand": "Maruti Suzuki", "price": 1500, "seats": 5, "fuel_type": "petrol", "description": "Fuel-efficient hatchback, easy to drive in the city."},
    {"name": "Kia Seltos", "brand": "Kia", "price": 3500, "seats": 5, "fuel_type": "petrol", "description": "Stylish SUV with a punchy engine."},
    {"name": "Tata Nexon", "brand": "Tata", "price": 3000, "seats": 5, "fuel_type": "electric", "description": "Compact electric SUV, smooth and eco-friendly."},
    {"name": "Toyota Fortuner", "brand": "Toyota", "price": 6000, "seats": 7, "fuel_type": "diesel", "description": "Powerful 7-seater SUV built for long journeys."},
]


class Command(BaseCommand):
    help = "Seed the database with sample cars for the rental system."

    def handle(self, *args, **options):
        created = 0
        for car in SAMPLE_CARS:
            obj, was_created = Car.objects.get_or_create(
                name=car["name"],
                defaults={
                    "brand": car["brand"],
                    "price": car["price"],
                    "seats": car["seats"],
                    "fuel_type": car["fuel_type"],
                    "description": car["description"],
                    "transmission": "automatic",
                    "is_available": True,
                },
            )
            if was_created:
                created += 1

        self.stdout.write(self.style.SUCCESS(f"Seeded {created} new car(s). Total cars: {Car.objects.count()}"))
        self.stdout.write("Add a photo for each car from the Django admin (/admin/) for best results.")
