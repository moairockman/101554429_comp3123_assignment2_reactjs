import { useEffect, useState } from 'react';

import {
    Link,
    useParams,
    useNavigate,
    useLocation
} from 'react-router-dom';

import {
    getEmployee,
    deleteEmployee
} from '../api/employeeApi';

import ProfilePicture from '../components/ProfilePicture';
import errorMessage from '../utils/errorMessage';

export default function EmployeeDetails() {
    const { id } = useParams();
    const navigate = useNavigate();
    const location = useLocation();

    const [employee, setEmployee] = useState(null);
    const [loading, setLoading] = useState(true);
    const [deleting, setDeleting] = useState(false);
    const [error, setError] = useState('');

    useEffect(() => {
        let active = true;

        setLoading(true);
        setEmployee(null);
        setError('');

        getEmployee(id)
            .then(data => {
                if (active) setEmployee(data);
            })
            .catch(err => {
                if (active) setError(errorMessage(err));
            })
            .finally(() => {
                if (active) setLoading(false);
            });

        return () => {
            active = false;
        };
    }, [id]);

    const handleDelete = async () => {
        if (!window.confirm('Delete this employee?')) {
            return;
        }

        setDeleting(true);
        setError('');

        try {
            await deleteEmployee(id);
            navigate('/employees', { replace: true });
        } catch (err) {
            setError(errorMessage(err));
        } finally {
            setDeleting(false);
        }
    };

    if (loading) {
        return (
            <div className="container py-5 text-center">
                <div className="spinner-border text-primary" />
                <p>Loading employee...</p>
            </div>
        );
    }

    if (!employee) {
        return (
            <div className="container py-4">
                <div className="alert alert-danger" role="alert">
                    {error || 'Employee not found.'}
                </div>

                <Link to="/employees" className="btn btn-secondary">
                    Back to Employees
                </Link>
            </div>
        );
    }

    const fields = [
        ['Employee ID', employee._id],
        ['First Name', employee.first_name],
        ['Last Name', employee.last_name],
        ['Email', employee.email],
        ['Gender', employee.gender],
        ['Position', employee.position],
        ['Department', employee.department],
        [
            'Salary',
            Number(employee.salary).toLocaleString('en-CA', {
                style: 'currency',
                currency: 'CAD'
            })
        ],
        [
            'Date of Joining',
            new Date(employee.date_of_joining)
                .toLocaleDateString('en-CA', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                    timeZone: 'UTC'
                })
        ]
    ];

    return (
        <main className="container py-4">
            <h1 className="fw-bold">Employee Details</h1>

            {location.state?.success && (
                <div className="alert alert-success" role="status">
                    {location.state.success}
                </div>
            )}

            {error && (
                <div className="alert alert-danger" role="alert">
                    {error}
                </div>
            )}

            <div className="card border-0 shadow-sm">
                <div className="card-body p-4">

                    <div className="text-center mb-4">
                        <ProfilePicture
                            key={employee.profile_picture}
                            picture={employee.profile_picture}
                            name={employee.first_name}
                            size={140}
                        />

                        <h2 className="mt-3">
                            {employee.first_name} {employee.last_name}
                        </h2>

                        <p className="text-muted">
                            {employee.position}
                        </p>
                    </div>

                    <div className="row g-4">
                        {fields.map(([label, value]) => (
                            <div className="col-md-6" key={label}>
                                <small className="text-muted">
                                    {label}
                                </small>

                                <div className="fw-semibold text-break">
                                    {value}
                                </div>
                            </div>
                        ))}
                    </div>

                    <hr />

                    <div className="d-flex flex-wrap gap-2">
                        <Link
                            to="/employees"
                            className="btn btn-outline-secondary"
                        >
                            Back
                        </Link>

                        <Link
                            to={`/employees/${id}/edit`}
                            className="btn btn-primary"
                        >
                            Edit Employee
                        </Link>

                        <button
                            className="btn btn-danger"
                            onClick={handleDelete}
                            disabled={deleting}
                        >
                            {deleting ? 'Deleting...' : 'Delete Employee'}
                        </button>
                    </div>

                </div>
            </div>
        </main>
    );
}