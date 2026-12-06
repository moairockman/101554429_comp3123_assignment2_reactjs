import { useState } from 'react';
import {
    Link,
    Navigate,
    useNavigate
} from 'react-router-dom';

import { useAuth } from '../context/AuthContext';
import errorMessage from '../utils/errorMessage';

export default function Login() {
    const [identifier, setIdentifier] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const { login, isAuthenticated } = useAuth();
    const navigate = useNavigate();

    if (isAuthenticated) {
        return <Navigate to="/employees" replace />;
    }

    const handleSubmit = async event => {
        event.preventDefault();
        setError('');

        const value = identifier.trim();

        if (!value || !password) {
            setError('Please complete all fields.');
            return;
        }

        if (
            value.includes('@') &&
            !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
        ) {
            setError('Enter a valid email address.');
            return;
        }

        setLoading(true);

        try {
            const credentials = value.includes('@')
                ? { email: value, password }
                : { username: value, password };

            await login(credentials);

            navigate('/employees', { replace: true });

        } catch (err) {
            setError(errorMessage(err));
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="container py-5">
            <div className="auth-card card shadow-sm mx-auto">
                <div className="card-body p-4">

                    <div className="text-center mb-4">
                        <i className="bi bi-people-fill fs-1 text-primary" />
                        <h2 className="mt-2">Welcome back</h2>
                        <p className="text-muted">
                            Sign in to manage your employees
                        </p>
                    </div>

                    {error && (
                        <div className="alert alert-danger" role="alert">
                            {error}
                        </div>
                    )}

                    <form onSubmit={handleSubmit}>
                        <div className="mb-3">
                            <label htmlFor="identifier" className="form-label">
                                Username or email
                            </label>

                            <input
                                id="identifier"
                                className="form-control"
                                value={identifier}
                                onChange={e => setIdentifier(e.target.value)}
                                autoComplete="username"
                                required
                            />
                        </div>

                        <div className="mb-3">
                            <label htmlFor="password" className="form-label">
                                Password
                            </label>

                            <input
                                id="password"
                                type="password"
                                className="form-control"
                                value={password}
                                onChange={e => setPassword(e.target.value)}
                                autoComplete="current-password"
                                required
                            />
                        </div>

                        <button
                            className="btn btn-primary w-100"
                            disabled={loading}
                            type="submit"
                        >
                            {loading ? 'Signing in...' : 'Sign in'}
                        </button>
                    </form>

                    <p className="text-center mt-4 mb-0">
                        No account? <Link to="/signup">Create one</Link>
                    </p>

                </div>
            </div>
        </div>
    );
}