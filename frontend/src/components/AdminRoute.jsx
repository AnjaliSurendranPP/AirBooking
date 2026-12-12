
import { useState, useEffect } from 'react';
import { Navigate } from 'react-router-dom';
import api from '../services/api';

function AdminRoute({ children }) {
    const [status, setStatus] = useState('checking');

    useEffect(() => {
        async function checkAdmin() {
            const token = localStorage.getItem('access');

            if (!token) {
                setStatus('unauthenticated');
                return;
            }

            try {
                await api.get('auth/admin/users/pending/', {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                });

                setStatus('admin');

            } catch (err) {
                if (err.response?.status === 401) {
                    setStatus('unauthenticated');
                } else if (err.response?.status === 403) {
                    setStatus('not-admin');
                } else {
                    setStatus('error');
                }
            }
        }

        checkAdmin();
    }, []);

    if (status === 'checking') {
        return <p className="container mt-5">Checking permissions...</p>;
    }

    if (status === 'unauthenticated') {
        return <Navigate to="/login" replace />;
    }

    if (status === 'not-admin') {
        return <Navigate to="/flights" replace />;
    }

    if (status === 'error') {
        return <p className="container mt-5">Unable to verify admin access. Please try again.</p>;
    }

    return children;
}

export default AdminRoute;
