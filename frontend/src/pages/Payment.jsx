
import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../services/api';

function Payment() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [message, setMessage] = useState('');
    const [error, setError] = useState('');

    async function handlePayment(result) {
        setMessage('');
        setError('');

        try {
            const token = localStorage.getItem('access');

            const response = await api.post(
                `bookings/${id}/pay/`,
                {
                    payment_result: result
                },
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setMessage(response.data.message || 'Payment processed.');

            if (result === 'success') {
                setTimeout(() => {
                    navigate('/my-trips');
                }, 1500);
            }

        } catch (err) {
            setError(
                JSON.stringify(err.response?.data || 'Payment failed')
            );
        }
    }

    return (
        <div className="container mt-5">
            <div className="row justify-content-center">
                <div className="col-md-6">
                    <div className="card shadow p-4">
                        <h2 className="mb-3">Payment</h2>

                        <p>Booking ID: {id}</p>
                        <p>Select a payment result to simulate payment.</p>

                        {message && (
                            <div className="alert alert-success">
                                {message}
                            </div>
                        )}

                        {error && (
                            <div className="alert alert-danger">
                                {error}
                            </div>
                        )}

                        <button
                            className="btn btn-success w-100 mb-3"
                            onClick={() => handlePayment('success')}
                        >
                            Simulate Successful Payment
                        </button>

                        <button
                            className="btn btn-danger w-100"
                            onClick={() => handlePayment('failure')}
                        >
                            Simulate Failed Payment
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Payment;
