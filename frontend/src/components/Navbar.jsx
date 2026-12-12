import { NavLink, useNavigate } from 'react-router-dom';

function Navbar() {

    const navigate = useNavigate();

    function handleLogout() {
        localStorage.removeItem('access');
        localStorage.removeItem('refresh');

        navigate('/login');
    }

    return (
        <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
            <div className="container">

                <NavLink className="navbar-brand" to="/flights">
                    AirBooking
                </NavLink>

                <div className="navbar-nav ms-auto">

                    <NavLink className="nav-link" to="/flights">
                        Search Flights
                    </NavLink>

                    <NavLink className="nav-link" to="/my-trips">
                        My Trips
                    </NavLink>

                    <button
                        className="btn btn-outline-light ms-2"
                        onClick={handleLogout}
                    >
                        Logout
                    </button>

                </div>

            </div>
        </nav>
    );
}

export default Navbar;