
import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Register from './pages/Register';
import Login from './pages/Login';
import Navbar from './components/Navbar';
import FlightSearch from './pages/FlightSearch';
import Booking from './pages/Booking';
import Payment from './pages/Payment';
import MyTrips from './pages/MyTrips';
import AdminDashboard from './pages/AdminDashBoard';
import AdminFlights from './pages/AdminFlights';
import AdminRoute from './components/AdminRoute';

function App() {
    return (
        <BrowserRouter>
            <Navbar />

            <Routes>
                <Route path="/register" element={<Register />} />
                <Route path="/login" element={<Login />} />
                <Route path="/flights" element={<FlightSearch />} />
                <Route path="/book/:id" element={<Booking />} />
                <Route path="/payment/:id" element={<Payment />} />
                <Route path="/my-trips" element={<MyTrips />} />

                <Route
                    path="/admin-dashboard"
                    element={
                        <AdminRoute>
                            <AdminDashboard />
                        </AdminRoute>
                    }
                />

                <Route
                    path="/admin-flights"
                    element={
                        <AdminRoute>
                            <AdminFlights />
                        </AdminRoute>
                    }
                />
            </Routes>
        </BrowserRouter>
    );
}

export default App;
