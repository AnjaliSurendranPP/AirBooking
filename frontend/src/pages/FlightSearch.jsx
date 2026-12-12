
import { useState } from 'react';
import api from '../services/api';

import { useNavigate } from 'react-router-dom';

function FlightSearch() {
    const navigate = useNavigate();
    const [departure, setDeparture] = useState('');
    const [arrival, setArrival] = useState('');
    const [date, setDate] = useState('');
    const [flights, setFlights] = useState([]);
    const [error, setError] = useState('');
    async function handleSearch(e) {
        e.preventDefault();
        setError('');
        setFlights([]);
        try {
            const token = localStorage.getItem('access');
            const response = await api.get('flights/search/', {
                params: {
                    departure: departure,
                    arrival: arrival,
                    date: date
                },
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });
            setFlights(response.data);
        } catch (err) {
            setError(
                JSON.stringify(
                    err.response?.data || 'Unable to search flights'
                )
            );
        }
    }
    return (
        <div className="container mt-5">
            <h2 className="text-center mb-4">
                Search Flights
            </h2>
            <div className="card shadow p-4">
                <form onSubmit={handleSearch}>
                    <div className="row">
                     <div className="col-md-4 mb-3">
                            <label>From</label>
                            <input
                                type="text"
                                className="form-control"
                                placeholder="Departure airport"
                                value={departure}
                                onChange={(e) => setDeparture(e.target.value)}
                                required
                            />
                        </div>
                        <div className="col-md-4 mb-3">
                            <label>To</label>
                            <input
                                type="text"
                                className="form-control"
                                placeholder="Arrival airport"
                                value={arrival}
                                onChange={(e) => setArrival(e.target.value)}
                                required
                            />
                        </div>
                        <div className="col-md-4 mb-3">
                            <label>Travel Date</label>
                            <input
                                type="date"
                                className="form-control"
                                value={date}
                                onChange={(e) => setDate(e.target.value)}
                                required
                            />
                        </div>
                    </div>
                    <button className="btn btn-primary w-100">
                        Search Flights
                    </button>
                </form>
            </div>
            {error && (
                <div className="alert alert-danger mt-3">
                    {error}
                </div>
            )}
            <div className="row mt-4">
                {flights.map((flight) => (
                    <div className="col-md-6 mb-3" key={flight.id}>
                        <div className="card shadow p-3">
                            <h5>{flight.airline}</h5>
                            <p>
                                Flight Number: {flight.flight_number}
                            </p>
                            <p>
                                {flight.departure_airport} → {flight.arrival_airport}
                            </p>
                            <p>
                                Departure: {new Date(flight.departure_time).toLocaleString()}
                            </p>
                            <p>
                                Arrival: {new Date(flight.arrival_time).toLocaleString()}
                            </p>
                            <p>
                                Price: ₹{flight.price}
                            </p>
                            <p>
                                Available Seats: {flight.available_seats}
                            </p>
                            <p>
                                Status: {flight.status}
                            </p>
                            <button
                                className="btn btn-primary w-100"
                                onClick={() => navigate(`/book/${flight.id}`)}
                            >
                                Book Now
                            </button>
                         </div>
                    </div>
                ))}
            </div>
            {flights.length === 0 && !error && (
                <p className="text-center mt-4">
                    Search for flights to see available results.
                </p>
            )}
        </div>
    );
}

export default FlightSearch;
