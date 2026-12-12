from django.shortcuts import render
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from rest_framework.permissions import IsAuthenticated
from django.shortcuts import get_object_or_404

from .models import Booking
from .serializers import BookingSerializer

class BookingListCreateView(APIView):
    permission_classes = [IsAuthenticated]
    def get(self, request):
        bookings = Booking.objects.filter(user=request.user)
        serializer = BookingSerializer(
            bookings,
            many=True
        )
        return Response(serializer.data)
    def post(self, request):
        serializer = BookingSerializer(data=request.data)
        if serializer.is_valid():
            flight = serializer.validated_data['flight']
            seats = serializer.validated_data['number_of_seats']
            total_price = flight.price * seats
            serializer.save(
                user=request.user,
                total_price=total_price
            )
            return Response(
                serializer.data,
                status=status.HTTP_201_CREATED
            )
        return Response(
            serializer.errors,
            status=status.HTTP_400_BAD_REQUEST
        )

class BookingPaymentView(APIView):
    permission_classes = [IsAuthenticated]
    def post(self, request, pk):
        booking = get_object_or_404(
            Booking,
            pk=pk,
            user=request.user
        )
        if booking.payment_status != 'pending':
            return Response(
                {"error": "Payment has already been processed."},
                status=status.HTTP_400_BAD_REQUEST
            )
        payment_result = request.data.get('payment_result')
        if payment_result not in ['success', 'failure']:
            return Response(
                {"error": "Use success or failure."},
                status=status.HTTP_400_BAD_REQUEST
            )
        if payment_result == 'failure':
            booking.payment_status = 'failed'
            booking.booking_status = 'cancelled'
            booking.save()
            return Response({
                "message": "Payment failed.",
                "payment_status": booking.payment_status
            })
        flight = booking.flight
        if flight.status == 'cancelled':
            return Response(
                {"error": "This flight is cancelled."},
                status=status.HTTP_400_BAD_REQUEST
            )
        if flight.available_seats < booking.number_of_seats:
            return Response(
                {"error": "Not enough seats available."},
                status=status.HTTP_400_BAD_REQUEST
            )
        flight.available_seats -= booking.number_of_seats
        flight.save()
        booking.payment_status = 'paid'
        booking.booking_status = 'confirmed'
        booking.save()
        return Response({
            "message": "Payment successful. Booking confirmed.",
            "booking_reference": str(booking.booking_reference),
            "payment_status": booking.payment_status,
            "booking_status": booking.booking_status
        })


class BookingCancelView(APIView):
    permission_classes = [IsAuthenticated]

    def post(self, request, pk):
        booking = get_object_or_404(
            Booking,
            pk=pk,
            user=request.user
        )

        # Check whether booking is confirmed
        if booking.booking_status != 'confirmed':
            return Response(
                {"error": "Only confirmed bookings can be cancelled."},
                status=status.HTTP_400_BAD_REQUEST
            )

        # Restore the seats to the flight
        flight = booking.flight
        flight.available_seats += booking.number_of_seats
        flight.save()

        # Update booking status
        booking.booking_status = 'cancelled'
        booking.save()

        return Response({
            "message": "Booking cancelled successfully.",
            "booking_status": booking.booking_status,
            "available_seats": flight.available_seats
        })
