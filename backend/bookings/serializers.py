from rest_framework import serializers
from .models import Booking
from flights.serializers import FlightSerializer

class BookingSerializer(serializers.ModelSerializer):
    flight_details = FlightSerializer(source='flight', read_only=True)
    class Meta:
        model = Booking
        fields = [
            'id',
            'booking_reference',
            'flight',
            'flight_details',
            'number_of_seats',
            'total_price',
            'payment_status',
            'booking_status',
            'booked_at'
        ]
        read_only_fields = [
            'id',
            'booking_reference',
            'total_price',
            'payment_status',
            'booking_status',
            'booked_at',
        ]
    def validate(self, attrs):
        flight = attrs['flight']
        seats = attrs['number_of_seats']
        if flight.status == 'cancelled':
            raise serializers.ValidationError(
                "This flight is cancelled."
            )
        if seats > flight.available_seats:
            raise serializers.ValidationError(
                "Not enough seats available."
            )
        return attrs