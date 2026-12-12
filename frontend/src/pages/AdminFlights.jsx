
import { useState, useEffect } from 'react';
import api from '../services/api';

function AdminFlights() {
    const [flights, setFlights] = useState([]);
    const [message, setMessage] = useState('');
    const [error, setError] = useState('');
    const [editingId, setEditingId] = useState(null);

    const [formData, setFormData] = useState({
        flight_number: '',
        airline: '',
        departure_airport: '',
        arrival_airport: '',
        departure_time: '',
        arrival_time: '',
        price: '',
        total_seats: '',
        available_seats: '',
        status: 'on_time'
    });

    const token = localStorage.getItem('access');

    async function getFlights() {
        try {
            const response = await api.get('admin/flights/', {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });

            setFlights(response.data);
        } catch (err) {
            setError('Unable to load flights.');
        }
    }

    useEffect(() => {
        getFlights();
    }, []);

    function handleChange(e) {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    }

    function handleEdit(flight) {
    setEditingId(flight.id);

    setFormData({
        flight_number: flight.flight_number,
        airline: flight.airline,
        departure_airport: flight.departure_airport,
        arrival_airport: flight.arrival_airport,
        departure_time: flight.departure_time.slice(0, 16),
        arrival_time: flight.arrival_time.slice(0, 16),
        price: flight.price,
        total_seats: flight.total_seats,
        available_seats: flight.available_seats,
        status: flight.status
    });

    window.scrollTo({ top: 0, behavior: 'smooth' });
}


    async function handleSubmit(e) {
        e.preventDefault();
        setError('');
        setMessage('');

        try {
            if (editingId) {
    await api.put(`admin/flights/${editingId}/`, formData, {
        headers: {
            Authorization: `Bearer ${token}`
        }
    });

    setMessage('Flight updated successfully!');
} else {
    await api.post('admin/flights/', formData, {
        headers: {
            Authorization: `Bearer ${token}`
        }
    });

    setMessage('Flight added successfully!');
}

setEditingId(null);




            setMessage('Flight added successfully!');

            setFormData({
                flight_number: '',
                airline: '',
                departure_airport: '',
                arrival_airport: '',
                departure_time: '',
                arrival_time: '',
                price: '',
                total_seats: '',
                available_seats: '',
                status: 'on_time'
            });

            getFlights();

        } catch (err) {
            setError(JSON.stringify(err.response?.data || 'Unable to add flight'));
        }
    }


    async function handleDelete(flightId) {
    const confirmed = window.confirm(
        'Are you sure you want to delete this flight?'
    );

    if (!confirmed) return;

    try {
        await api.delete(`admin/flights/${flightId}/`, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        });

        setMessage('Flight deleted successfully!');
        getFlights();

    } catch (err) {
        setError(
            JSON.stringify(err.response?.data || 'Unable to delete flight')
        );
    }
}


    return (
        <div className="container mt-5">
            <h2>Admin Flight Management</h2>

            {message && <div className="alert alert-success">{message}</div>}
            {error && <div className="alert alert-danger">{error}</div>}

            <div className="card shadow p-4 my-4">
                <h4 className="mb-3">Add New Flight</h4>

                <form onSubmit={handleSubmit}>
                    <div className="row">
                        {[
                            ['flight_number', 'Flight Number'],
                            ['airline', 'Airline'],
                            ['departure_airport', 'Departure Airport'],
                            ['arrival_airport', 'Arrival Airport'],
                            ['departure_time', 'Departure Time'],
                            ['arrival_time', 'Arrival Time'],
                            ['price', 'Price'],
                            ['total_seats', 'Total Seats'],
                            ['available_seats', 'Available Seats']
                        ].map(([name, label]) => (
                            <div className="col-md-6 mb-3" key={name}>
                                <label className="form-label">{label}</label>
                                <input
                                    type={
                                        name.includes('time') ? 'datetime-local' :
                                        ['price'].includes(name) ? 'number' :
                                        ['total_seats', 'available_seats'].includes(name) ? 'number' :
                                        'text'
                                    }
                                    step={name === 'price' ? '0.01' : undefined}
                                    min={['price', 'total_seats', 'available_seats'].includes(name) ? '0' : undefined}
                                    className="form-control"
                                    name={name}
                                    value={formData[name]}
                                    onChange={handleChange}
                                    required
                                />
                            </div>
                        ))}
                    </div>

                    <label className="form-label">Flight Status</label>
                    <select
                        className="form-select mb-3"
                        name="status"
                        value={formData.status}
                        onChange={handleChange}
                    >
                        <option value="on_time">On Time</option>
                        <option value="delayed">Delayed</option>
                        <option value="cancelled">Cancelled</option>
                    </select>

                    <button className="btn btn-primary" type="submit">
    {editingId ? 'Update Flight' : 'Add Flight'}
</button>

{editingId && (
    <button
        type="button"
        className="btn btn-secondary ms-2"
        onClick={() => {
            setEditingId(null);
            setFormData({
                flight_number: '',
                airline: '',
                departure_airport: '',
                arrival_airport: '',
                departure_time: '',
                arrival_time: '',
                price: '',
                total_seats: '',
                available_seats: '',
                status: 'on_time'
            });
        }}
    >
        Cancel
    </button>
)}
                </form>
            </div>

            <h4>All Flights</h4>

            <div className="row">
                {flights.map((flight) => (
                    <div className="col-md-6 mb-3" key={flight.id}>
                        <div className="card shadow p-3">
                            <h5>{flight.airline} - {flight.flight_number}</h5>
                            <p>
                                {flight.departure_airport} → {flight.arrival_airport}
                            </p>
                            <p>Price: ₹{flight.price}</p>
                            <p>
                                Seats: {flight.available_seats}/{flight.total_seats}
                            </p>
                            <p>Status: {flight.status}</p>
                        </div>



                        <button
    className="btn btn-warning me-2"
    onClick={() => handleEdit(flight)}
>
    Edit
</button>

<button
    className="btn btn-danger"
    onClick={() => handleDelete(flight.id)}
>
    Delete
</button>



                    </div>
                ))}
            </div>
        </div>
    );
}

export default AdminFlights;
