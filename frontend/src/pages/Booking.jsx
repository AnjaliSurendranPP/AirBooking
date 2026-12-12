
import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../services/api';

function Booking() {

    const { id } = useParams();
    const navigate = useNavigate();

    const [flight, setFlight] = useState(null);
    const [seats, setSeats] = useState(1);
    const [error, setError] = useState('');

    useEffect(() => {
        async function getFlight() {
            try {
                const token = localStorage.getItem('access');

                const response = await api.get(`flights/${id}/`, {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                });

                setFlight(response.data);

            } catch (err) {
                setError('Unable to load flight details.');
            }
        }

        getFlight();
    }, [id]);

    async function handleBooking(e) {
        e.preventDefault();
        setError('');

        try {
            const token = localStorage.getItem('access');

            const response = await api.post(
                'bookings/',
                {
                    flight: Number(id),
                    number_of_seats: Number(seats)
                },
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            navigate(`/payment/${response.data.id}`);

        } catch (err) {
            setError(
                JSON.stringify(
                    err.response?.data || 'Booking failed'
                )
            );
        }
    }

    if (!flight) {
        return <div className="container mt-5">Loading flight details...</div>;
    }

    return (
        <div className="container mt-5">

            <div className="row justify-content-center">

                <div className="col-md-6">

                    <div className="card shadow p-4">

                        <h2 className="mb-4">Book Your Flight</h2>

                        {error && (
                            <div className="alert alert-danger">
                                {error}
                            </div>
                        )}

                        <h5>{flight.airline}</h5>

                        <p>Flight: {flight.flight_number}</p>

                        <p>
                            {flight.departure_airport} → {flight.arrival_airport}
                        </p>

                        <p>
                            Price per seat: ₹{flight.price}
                        </p>

                        <p>
                            Available seats: {flight.available_seats}
                        </p>

                        <hr />

                        <form onSubmit={handleBooking}>

                            <label className="form-label">
                                Number of seats
                            </label>

                            <input
                                type="number"
                                className="form-control mb-3"
                                min="1"
                                max={flight.available_seats}
                                value={seats}
                                onChange={(e) => setSeats(e.target.value)}
                                required
                            />

                            <h5>
                                Total Price: ₹
                                {(Number(flight.price) * Number(seats)).toFixed(2)}
                            </h5>

                            <button
                                type="submit"
                                className="btn btn-primary w-100 mt-3"
                            >
                                Continue to Payment
                            </button>

                        </form>

                    </div>

                </div>

            </div>

        </div>
    );
}

export default Booking;
