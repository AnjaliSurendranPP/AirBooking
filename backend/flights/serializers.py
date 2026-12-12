from rest_framework import serializers
from .models import Flight

class FlightSerializer(serializers.ModelSerializer):
    class Meta:
        model = Flight
        fields = '__all__'
        read_only_fields = ['id', 'created_at']
    def validate(self, attrs):
        total_seats = attrs.get(
            'total_seats',
            self.instance.total_seats if self.instance else None
        )
        available_seats = attrs.get(
            'available_seats',
            self.instance.available_seats if self.instance else None
        )
        departure_time = attrs.get(
            'departure_time',
            self.instance.departure_time if self.instance else None
        )
        arrival_time = attrs.get(
            'arrival_time',
            self.instance.arrival_time if self.instance else None
        )
        if total_seats is not None and available_seats is not None:
            if available_seats > total_seats:
                raise serializers.ValidationError(
                    "Available seats cannot exceed total seats."
                )
        if departure_time and arrival_time:
            if departure_time >= arrival_time:
                raise serializers.ValidationError(
                    "Arrival time must be after departure time."
                )
        return attrs