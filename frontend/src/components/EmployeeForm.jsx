import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import ProfilePicture from './ProfilePicture';
import errorMessage from '../utils/errorMessage';

export default function EmployeeForm({
                                         initialData = {},
                                         onSubmit,
                                         buttonText = 'Save Employee'
                                     }) {
    const [form, setForm] = useState({
        first_name: initialData.first_name || '',
        last_name: initialData.last_name || '',
        email: initialData.email || '',
        gender: initialData.gender || '',
        position: initialData.position || '',
        department: initialData.department || '',
        salary: initialData.salary ?? '',
        date_of_joining:
            initialData.date_of_joining?.slice(0, 10) || ''
    });

    const [file, setFile] = useState(null);
    const [preview, setPreview] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (!file) {
            setPreview('');
            return;
        }

        const url = URL.createObjectURL(file);
        setPreview(url);

        return () => URL.revokeObjectURL(url);
    }, [file]);

    const handleChange = event => {
        setForm(previous => ({
            ...previous,
            [event.target.name]: event.target.value
        }));
    };

    const handleFile = event => {
        const selected = event.target.files[0];

        setError('');
        setFile(null);

        if (!selected) return;

        const allowed = [
            'image/jpeg',
            'image/png',
            'image/webp'
        ];

        if (!allowed.includes(selected.type)) {
            setError('Only JPEG, PNG and WebP images are allowed.');
            event.target.value = '';
            return;
        }

        if (selected.size > 2 * 1024 * 1024) {
            setError('Profile picture must not exceed 2 MB.');
            event.target.value = '';
            return;
        }

        setFile(selected);
    };

    const handleSubmit = async event => {
        event.preventDefault();
        setError('');

        if (Object.values(form).some(
            value => !String(value).trim()
        )) {
            setError('Please complete all employee fields.');
            return;
        }

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
            setError('Enter a valid email address.');
            return;
        }

        if (
            !Number.isFinite(Number(form.salary)) ||
            Number(form.salary) <= 0 ||
            Number(form.salary) > 100000000
        ) {
            setError('Enter a valid positive salary.');
            return;
        }

        const data = new FormData();

        Object.entries(form).forEach(([key, value]) => {
            data.append(key, String(value).trim());
        });

        if (file) {
            data.append('profile_picture', file);
        }

        setLoading(true);

        try {
            await onSubmit(data);
        } catch (err) {
            setError(errorMessage(err));
        } finally {
            setLoading(false);
        }
    };

    const fields = [
        ['first_name', 'First Name', 'text', 50],
        ['last_name', 'Last Name', 'text', 50],
        ['email', 'Email Address', 'email', 254],
        ['position', 'Position', 'text', 100],
        ['department', 'Department', 'text', 100],
        ['salary', 'Salary (CAD)', 'number'],
        ['date_of_joining', 'Date of Joining', 'date']
    ];

    return (
        <div className="card border-0 shadow-sm">
            <div className="card-body p-4">

                {error && (
                    <div className="alert alert-danger" role="alert">
                        {error}
                    </div>
                )}

                <form onSubmit={handleSubmit}>
                    <fieldset disabled={loading}>

                        <div className="text-center mb-4">
                            {preview ? (
                                <img
                                    src={preview}
                                    alt="Selected profile preview"
                                    style={{
                                        width: 120,
                                        height: 120,
                                        objectFit: 'cover',
                                        borderRadius: '50%'
                                    }}
                                />
                            ) : (
                                <ProfilePicture
                                    picture={initialData.profile_picture}
                                    size={120}
                                />
                            )}

                            <div className="mt-3">
                                <label
                                    htmlFor="profile_picture"
                                    className="form-label"
                                >
                                    Profile Picture
                                </label>

                                <input
                                    id="profile_picture"
                                    type="file"
                                    className="form-control"
                                    accept="image/jpeg,image/png,image/webp"
                                    onChange={handleFile}
                                />

                                <small className="text-muted">
                                    JPEG, PNG or WebP. Maximum 2 MB.
                                </small>
                            </div>
                        </div>

                        <div className="row g-3">
                            {fields.map(([name, label, type, max]) => (
                                <div className="col-md-6" key={name}>
                                    <label
                                        htmlFor={name}
                                        className="form-label"
                                    >
                                        {label}
                                    </label>

                                    <input
                                        id={name}
                                        name={name}
                                        type={type}
                                        className="form-control"
                                        value={form[name]}
                                        onChange={handleChange}
                                        maxLength={max}
                                        min={type === 'number' ? 0.01 : undefined}
                                        max={type === 'number' ? 100000000 : undefined}
                                        step={type === 'number' ? '0.01' : undefined}
                                        required
                                    />
                                </div>
                            ))}

                            <div className="col-md-6">
                                <label
                                    htmlFor="gender"
                                    className="form-label"
                                >
                                    Gender
                                </label>

                                <select
                                    id="gender"
                                    name="gender"
                                    className="form-select"
                                    value={form.gender}
                                    onChange={handleChange}
                                    required
                                >
                                    <option value="">Select gender</option>
                                    <option value="Male">Male</option>
                                    <option value="Female">Female</option>
                                    <option value="Other">Other</option>
                                </select>
                            </div>
                        </div>

                        <div className="d-flex gap-2 mt-4">
                            <button
                                type="submit"
                                className="btn btn-primary"
                                disabled={loading}
                            >
                                {loading ? 'Saving...' : buttonText}
                            </button>

                            <Link
                                to="/employees"
                                className="btn btn-outline-secondary"
                            >
                                Cancel
                            </Link>
                        </div>

                    </fieldset>
                </form>
            </div>
        </div>
    );
}