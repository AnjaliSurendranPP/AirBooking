import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../services/api';

function Login() {

    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        username: '',
        password: ''
    });

    const [error, setError] = useState('');

    function handleChange(e) {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    }

    async function handleSubmit(e) {
        e.preventDefault();
        setError('');

        try {
            const response = await api.post(
                'auth/login/',
                formData
            );

            localStorage.setItem(
                'access',
                response.data.access
            );

            localStorage.setItem(
                'refresh',
                response.data.refresh
            );

            navigate('/flights');

        } catch (error) {
            setError(
                JSON.stringify(
                    error.response?.data || 'Login failed'
                )
            );
        }
    }

    return (
        <div className="container mt-5">
            <div className="row justify-content-center">
                <div className="col-md-5">

                    <div className="card shadow p-4">

                        <h2 className="text-center mb-4">
                            Login
                        </h2>

                        {error && (
                            <div className="alert alert-danger">
                                {error}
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
                                Login
                            </button>

                        </form>

                        <p className="text-center mt-3">
                            Don't have an account?{' '}
                            <Link to="/register">Register</Link>
                        </p>

                    </div>
                </div>
            </div>
        </div>
    );
}

export default Login;