from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from rest_framework.permissions import IsAdminUser, IsAuthenticated
from django.shortcuts import get_object_or_404
from .models import Flight
from .serializers import FlightSerializer
from django.utils.dateparse import parse_date
from django.db.models import Q

class AdminFlightListCreateView(APIView):
    permission_classes = [IsAdminUser]
    def get(self, request):
        flights = Flight.objects.all()
        serializer = FlightSerializer(flights, many=True)
        return Response(serializer.data)
    def post(self, request):
        serializer = FlightSerializer(data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(
                serializer.data,
                status=status.HTTP_201_CREATED
            )
        return Response(
            serializer.errors,
            status=status.HTTP_400_BAD_REQUEST
        )

class AdminFlightDetailView(APIView):
    permission_classes = [IsAdminUser]
    def get(self, request, pk):
        flight = get_object_or_404(Flight, pk=pk)
        serializer = FlightSerializer(flight)
        return Response(serializer.data)

    def put(self, request, pk):
        flight = get_object_or_404(Flight, pk=pk)
        serializer = FlightSerializer(
            flight,
            data=request.data
        )
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)
        return Response(
            serializer.errors,
            status=status.HTTP_400_BAD_REQUEST
        )

    def delete(self, request, pk):
        flight = get_object_or_404(Flight, pk=pk)
        flight.delete()
        return Response(
            {"message": "Flight deleted successfully"},
            status=status.HTTP_200_OK
        )

class FlightSearchView(APIView):
    permission_classes = [IsAuthenticated]
    def get(self, request):
        departure = request.query_params.get('departure')
        arrival = request.query_params.get('arrival')
        travel_date = request.query_params.get('date')
        flights = Flight.objects.all()
        if departure:
            flights = flights.filter(
                departure_airport__icontains=departure
            )
        if arrival:
            flights = flights.filter(
                arrival_airport__icontains=arrival
            )
        if travel_date:
            date_value = parse_date(travel_date)
            if date_value is None:
                return Response(
                    {"error": "Invalid date. Use YYYY-MM-DD format."},
                    status=status.HTTP_400_BAD_REQUEST
                )
            flights = flights.filter(
                departure_time__date=date_value
            )
        flights = flights.filter(
            available_seats__gt=0,
            status__in=['on_time', 'delayed']
        )
        serializer = FlightSerializer(flights, many=True)
        return Response(serializer.data)

class FlightDetailView(APIView):
    permission_classes = [IsAuthenticated]
    def get(self, request, pk):
        flight = get_object_or_404(Flight, pk=pk)
        serializer = FlightSerializer(flight)
        return Response(serializer.data)