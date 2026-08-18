from django.shortcuts import render

# Create your views here.
from rest_framework.decorators import api_view
from rest_framework.response import Response
from rest_framework import status

from .models import Contact
from .serializers import ContactSerializer


@api_view(["POST"])
def contact_api(request):

    serializer = ContactSerializer(data=request.data)

    if serializer.is_valid():
        serializer.save()
        return Response(
            {
                "message": "Message sent successfully"
            },
            status=status.HTTP_201_CREATED
        )

    return Response(serializer.errors, status=400)