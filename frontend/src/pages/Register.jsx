import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../services/api';

function Register() {

    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        username: '',
        email: '',
        first_name: '',
        last_name: '',
        password: ''
    });

    const [error, setError] = useState('');
    const [message, setMessage] = useState('');

    function handleChange(e) {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    }

    async function handleSubmit(e) {
        e.preventDefault();

        setError('');
        setMessage('');

        try {
            const response = await api.post(
                'auth/register/',
                formData
            );

            setMessage(response.data.message);

            setTimeout(() => {
                navigate('/login');
            }, 1500);

        } catch (error) {
            setError(JSON.stringify(error.response?.data || 'Registration failed'));
        }
    }

    return (
        <div className="container mt-5">
            <div className="row justify-content-center">
                <div className="col-md-5">

                    <div className="card shadow p-4">

                        <h2 className="text-center mb-4">
                            Create Account
                        </h2>

                        {error && (
                            <div className="alert alert-danger">
                                {error}
                            </div>
                        )}

                        {message && (
                            <div className="alert alert-success">
                                {message}
                                <p className="mb-0">
                                    Your account is waiting for admin approval.
                                </p>
                            </div>
                        )}

                        <form onSubmit={handleSubmit}>

                            <input
                                type="text"
                                name="username"
                                className="form-control mb-3"
                                placeholder="Username"
                                value={formData.username}
                                onChange={handleChange}
                                required
                            />

                            <input
                                type="email"
                                name="email"
                                className="form-control mb-3"
                                placeholder="Email"
                                value={formData.email}
                                onChange={handleChange}
                                required
                            />

                            <input
                                type="text"
                                name="first_name"
                                className="form-control mb-3"
                                placeholder="First name"
                                value={formData.first_name}
                                onChange={handleChange}
                            />

                            <input
                                type="text"
                                name="last_name"
                                className="form-control mb-3"
                                placeholder="Last name"
                                value={formData.last_name}
                                onChange={handleChange}
                            />

                            <input
                                type="password"
                                name="password"
                                className="form-control mb-3"
                                placeholder="Password"
                                value={formData.password}
                                onChange={handleChange}
                                required
                            />

                            <button
                                type="submit"
                                className="btn btn-primary w-100"
                            >
                                Register
                            </button>

                        </form>

                        <p className="text-center mt-3">
                            Already have an account?{' '}
                            <Link to="/login">Login</Link>
                        </p>

                    </div>
                </div>
            </div>
        </div>
    );
}

export default Register;