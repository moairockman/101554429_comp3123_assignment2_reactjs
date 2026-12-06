import { useState } from 'react';
import {
    Link,
    Navigate,
    useNavigate
} from 'react-router-dom';

import { signupUser } from '../api/userApi';
import { useAuth } from '../context/AuthContext';
import errorMessage from '../utils/errorMessage';

export default function Signup() {
    const [form, setForm] = useState({
        username: '',
        email: '',
        password: '',
        confirmPassword: ''
    });

    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const { isAuthenticated } = useAuth();
    const navigate = useNavigate();

    if (isAuthenticated) {
        return <Navigate to="/employees" replace />;
    }

    const handleChange = event => {
        setForm({
            ...form,
            [event.target.name]: event.target.value
        });
    };

    const handleSubmit = async event => {
        event.preventDefault();
        setError('');

        const username = form.username.trim();
        const email = form.email.trim();

        if (!/^[a-zA-Z0-9_]{3,30}$/.test(username)) {
            setError('Username must contain 3-30 letters, numbers or underscores.');
            return;
        }

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            setError('Enter a valid email address.');
            return;
        }

        if (
            form.password.length < 8 ||
            new TextEncoder().encode(form.password).length > 72 ||
            !/[A-Z]/.test(form.password) ||
            !/[a-z]/.test(form.password) ||
            !/[0-9]/.test(form.password)
        ) {
            setError(
                'Password must contain at least 8 characters, uppercase, lowercase and a number, with a maximum of 72 bytes.'
            );
            return;
        }

        if (form.password !== form.confirmPassword) {
            setError('Passwords do not match.');
            return;
        }

        setLoading(true);

        try {
            await signupUser({
                username,
                email,
                password: form.password
            });

            navigate('/login', { replace: true });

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
                        <i className="bi bi-person-plus-fill fs-1 text-primary" />
                        <h2 className="mt-2">Create an account</h2>
                        <p className="text-muted">
                            Get started with employee management
                        </p>
                    </div>

                    {error && (
                        <div className="alert alert-danger" role="alert">
                            {error}
                        </div>
                    )}

                    <form onSubmit={handleSubmit}>
                        {[
                            ['username', 'Username', 'text', 'username'],
                            ['email', 'Email', 'email', 'email'],
                            ['password', 'Password', 'password', 'new-password'],
                            ['confirmPassword', 'Confirm password', 'password', 'new-password']
                        ].map(([name, label, type, autocomplete]) => (
                            <div className="mb-3" key={name}>
                                <label htmlFor={name} className="form-label">
                                    {label}
                                </label>

                                <input
                                    id={name}
                                    name={name}
                                    type={type}
                                    className="form-control"
                                    value={form[name]}
                                    onChange={handleChange}
                                    autoComplete={autocomplete}
                                    required
                                />
                            </div>
                        ))}

                        <p className="small text-muted">
                            Use at least 8 characters, including uppercase,
                            lowercase and a number.
                        </p>

                        <button
                            type="submit"
                            className="btn btn-primary w-100"
                            disabled={loading}
                        >
                            {loading ? 'Creating account...' : 'Create account'}
                        </button>
                    </form>

                    <p className="text-center mt-4 mb-0">
                        Already registered? <Link to="/login">Sign in</Link>
                    </p>

                </div>
            </div>
        </div>
    );
}