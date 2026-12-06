import { Link } from 'react-router-dom';

export default function NotFound() {
    return (
        <div className="container text-center py-5">
            <h1 className="display-1 fw-bold">404</h1>

            <h2>Page not found</h2>

            <p className="text-muted">
                The page you requested does not exist.
            </p>

            <Link to="/" className="btn btn-primary">
                Return home
            </Link>
        </div>
    );
}