import { useEffect, useState } from 'react';
import {
    Link,
    useParams,
    useNavigate
} from 'react-router-dom';

import EmployeeForm from '../components/EmployeeForm';

import {
    getEmployee,
    updateEmployee
} from '../api/employeeApi';

import errorMessage from '../utils/errorMessage';

export default function EditEmployee() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [employee, setEmployee] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        let active = true;

        setLoading(true);
        setError('');
        setEmployee(null);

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

    const handleSubmit = async data => {
        await updateEmployee(id, data);

        navigate(`/employees/${id}`, {
            replace: true,
            state: {
                success: 'Employee updated successfully.'
            }
        });
    };

    if (loading) {
        return (
            <div className="container py-5 text-center">
                <div className="spinner-border text-primary" />
                <p>Loading employee...</p>
            </div>
        );
    }

    if (error || !employee) {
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

    return (
        <main className="container py-4">
            <h1 className="fw-bold">Edit Employee</h1>

            <p className="text-muted">
                Update employee information.
            </p>

            <EmployeeForm
                key={employee._id}
                initialData={employee}
                onSubmit={handleSubmit}
                buttonText="Save Changes"
            />
        </main>
    );
}