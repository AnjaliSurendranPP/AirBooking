
import { useState, useEffect } from 'react';
import api from '../services/api';

function MyTrips() {
    const [bookings, setBookings] = useState([]);
    const [error, setError] = useState('');
    const [message, setMessage] = useState('');

    const token = localStorage.getItem('access');

    async function getBookings() {
        try {
            const response = await api.get('bookings/', {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });

            setBookings(response.data);
        } catch (err) {
            setError('Unable to load your trips.');
        }
    }

    useEffect(() => {
        getBookings();
    }, []);

    async function cancelBooking(bookingId) {
        const confirmCancel = window.confirm(
            'Are you sure you want to cancel this booking?'
        );

        if (!confirmCancel) {
            return;
        }

        try {
            await api.post(
                `bookings/${bookingId}/cancel/`,
                {},
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setMessage('Booking cancelled successfully.');
            setError('');

            await getBookings();

        } catch (err) {
            setError(
                err.response?.data?.error || 'Unable to cancel booking.'
            );
            setMessage('');
        }
    }

    return (
        <div className="container mt-5">
            <h2 className="mb-4">My Trips</h2>

            {error && (
                <div className="alert alert-danger">{error}</div>
            )}

            {message && (
                <div className="alert alert-success">{message}</div>
            )}

            {bookings.length === 0 && !error && (
                <p>You have no bookings yet.</p>
            )}

            <div className="row">
                {bookings.map((booking) => (
                    <div className="col-md-6 mb-3" key={booking.id}>
                        <div className="card shadow p-3">
                            <h5>Booking Reference</h5>
                            <p>{booking.booking_reference}</p>

                            <h5>{booking.flight_details.airline}</h5>

                            <p>
                                Flight Number: {booking.flight_details.flight_number}
                            </p>

                            <p>
                                {booking.flight_details.departure_airport}
                                {' → '}
                                {booking.flight_details.arrival_airport}
                            </p>

                            <p>
                                Departure: {new Date(
                                    booking.flight_details.departure_time
                                ).toLocaleString()}
                            </p>

                            <p>Seats: {booking.number_of_seats}</p>
                            <p>Total Price: ₹{booking.total_price}</p>
                            <p>Payment: {booking.payment_status}</p>
                            <p>Booking Status: {booking.booking_status}</p>

                            <p>
                                Booked At: {new Date(
                                    booking.booked_at
                                ).toLocaleString()}
                            </p>

                            {booking.booking_status === 'confirmed' && (
                                <button
                                    className="btn btn-danger"
                                    onClick={() => cancelBooking(booking.id)}
                                >
                                    Cancel Booking
                                </button>
                            )}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default MyTrips;
