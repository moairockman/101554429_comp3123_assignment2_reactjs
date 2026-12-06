import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
    const { user, isAuthenticated, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login', { replace: true });
    };

    return (
        <nav className="navbar navbar-dark bg-dark shadow-sm">
            <div className="container d-flex flex-wrap gap-3">

                <Link
                    className="navbar-brand fw-bold"
                    to={isAuthenticated ? '/employees' : '/login'}
                >
                    <i className="bi bi-people-fill me-2" />
                    EmployeeHub
                </Link>

                <div className="d-flex align-items-center flex-wrap gap-3">
                    {isAuthenticated ? (
                        <>
                            <Link className="text-white text-decoration-none" to="/employees">
                                Employees
                            </Link>

                            <span className="text-white-50">
                                {user?.username}
                            </span>

                            <button
                                className="btn btn-outline-light btn-sm"
                                onClick={handleLogout}
                            >
                                <i className="bi bi-box-arrow-right me-1" />
                                Logout
                            </button>
                        </>
                    ) : (
                        <>
                            <Link className="text-white text-decoration-none" to="/login">
                                Login
                            </Link>

                            <Link className="btn btn-primary btn-sm" to="/signup">
                                Sign up
                            </Link>
                        </>
                    )}
                </div>

            </div>
        </nav>
    );
}