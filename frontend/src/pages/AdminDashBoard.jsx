
import { useState, useEffect } from 'react';
import api from '../services/api';

function AdminDashboard() {
    const [users, setUsers] = useState([]);
    const [error, setError] = useState('');
    const [message, setMessage] = useState('');

    async function getPendingUsers() {
        try {
            const token = localStorage.getItem('access');

            const response = await api.get(
                'auth/admin/users/pending/',
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setUsers(response.data);
        } catch (err) {
            setError(
                JSON.stringify(err.response?.data || 'Unable to load users')
            );
        }
    }

    useEffect(() => {
        getPendingUsers();
    }, []);

    async function handleApproval(userId, status) {
        setError('');
        setMessage('');

        try {
            const token = localStorage.getItem('access');

            await api.post(
                `auth/admin/users/${userId}/approve/`,
                {
                    approval_status: status
                },
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setMessage(`User ${status} successfully.`);
            getPendingUsers();

        } catch (err) {
            setError(
                JSON.stringify(err.response?.data || 'Action failed')
            );
        }
    }

    return (
        <div className="container mt-5">
            <h2 className="mb-4">Admin Dashboard</h2>

            <h4 className="mb-3">Pending User Registrations</h4>

            {message && (
                <div className="alert alert-success">{message}</div>
            )}

            {error && (
                <div className="alert alert-danger">{error}</div>
            )}

            {users.length === 0 && !error && (
                <p>No pending users.</p>
            )}

            <div className="row">
                {users.map((user) => (
                    <div className="col-md-6 mb-3" key={user.id}>
                        <div className="card shadow p-3">
                            <h5>{user.username}</h5>
                            <p>Email: {user.email}</p>

                            <button
                                className="btn btn-success mb-2"
                                onClick={() =>
                                    handleApproval(user.id, 'approved')
                                }
                            >
                                Approve
                            </button>

                            <button
                                className="btn btn-danger"
                                onClick={() =>
                                    handleApproval(user.id, 'rejected')
                                }
                            >
                                Reject
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default AdminDashboard;

