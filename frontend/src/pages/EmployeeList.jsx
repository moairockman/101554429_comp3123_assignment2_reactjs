import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

import {
    getEmployees,
    searchEmployees,
    deleteEmployee
} from '../api/employeeApi';

import EmployeeTable from '../components/EmployeeTable';
import errorMessage from '../utils/errorMessage';

export default function EmployeeList() {
    const [employees, setEmployees] = useState([]);
    const [department, setDepartment] = useState('');
    const [position, setPosition] = useState('');
    const [activeFilters, setActiveFilters] = useState({});
    const [loading, setLoading] = useState(true);
    const [deletingId, setDeletingId] = useState(null);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    const loadEmployees = async (filters = {}) => {
        setLoading(true);
        setError('');

        try {
            const data = Object.keys(filters).length
                ? await searchEmployees(filters)
                : await getEmployees();

            setEmployees(data);
            setActiveFilters(filters);

        } catch (err) {
            setError(errorMessage(err));
            setEmployees([]);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadEmployees();
    }, []);

    const handleSearch = event => {
        event.preventDefault();
        setSuccess('');

        const filters = {};

        if (department.trim()) {
            filters.department = department.trim();
        }

        if (position.trim()) {
            filters.position = position.trim();
        }

        loadEmployees(filters);
    };

    const handleClear = () => {
        setDepartment('');
        setPosition('');
        setSuccess('');
        loadEmployees();
    };

    const handleDelete = async employee => {
        const confirmed = window.confirm(
            `Delete ${employee.first_name} ${employee.last_name}?`
        );

        if (!confirmed) return;

        setDeletingId(employee._id);
        setError('');
        setSuccess('');

        try {
            await deleteEmployee(employee._id);

            await loadEmployees(activeFilters);

            setSuccess('Employee deleted successfully.');

        } catch (err) {
            setError(errorMessage(err));
        } finally {
            setDeletingId(null);
        }
    };

    const departments = new Set(
        employees.map(employee => employee.department)
    ).size;

    return (
        <main className="container py-4">

            <div className="d-flex justify-content-between align-items-center flex-wrap gap-3 mb-4">
                <div>
                    <h1 className="fw-bold mb-1">Employees</h1>

                    <p className="text-muted mb-0">
                        Manage your employee records
                    </p>
                </div>

                <Link
                    to="/employees/add"
                    className="btn btn-primary"
                >
                    <i className="bi bi-person-plus me-2" />
                    Add Employee
                </Link>
            </div>

            {error && (
                <div className="alert alert-danger" role="alert">
                    {error}
                </div>
            )}

            {success && (
                <div className="alert alert-success" role="status">
                    {success}
                </div>
            )}

            <div className="row g-3 mb-4">
                <div className="col-md-6">
                    <div className="card border-0 shadow-sm p-4">
                        <span className="text-muted">
                            Employees displayed
                        </span>

                        <h2 className="fw-bold mt-2 mb-0">
                            {employees.length}
                        </h2>
                    </div>
                </div>

                <div className="col-md-6">
                    <div className="card border-0 shadow-sm p-4">
                        <span className="text-muted">
                            Departments displayed
                        </span>

                        <h2 className="fw-bold mt-2 mb-0">
                            {departments}
                        </h2>
                    </div>
                </div>
            </div>

            <div className="card border-0 shadow-sm mb-4">
                <div className="card-body">
                    <h5 className="mb-3">
                        <i className="bi bi-search me-2" />
                        Search Employees
                    </h5>

                    <form
                        onSubmit={handleSearch}
                        className="row g-3 align-items-end"
                    >
                        <div className="col-md-4">
                            <label htmlFor="department" className="form-label">
                                Department
                            </label>

                            <input
                                id="department"
                                className="form-control"
                                placeholder="e.g. Engineering"
                                value={department}
                                maxLength={100}
                                onChange={e => setDepartment(e.target.value)}
                            />
                        </div>

                        <div className="col-md-4">
                            <label htmlFor="position" className="form-label">
                                Position
                            </label>

                            <input
                                id="position"
                                className="form-control"
                                placeholder="e.g. Developer"
                                value={position}
                                maxLength={100}
                                onChange={e => setPosition(e.target.value)}
                            />
                        </div>

                        <div className="col-md-4 d-flex gap-2">
                            <button
                                className="btn btn-primary"
                                disabled={loading || Boolean(deletingId)}
                                type="submit"
                            >
                                Search
                            </button>

                            <button
                                className="btn btn-outline-secondary"
                                type="button"
                                disabled={loading || Boolean(deletingId)}
                                onClick={handleClear}
                            >
                                Clear
                            </button>
                        </div>
                    </form>
                </div>
            </div>

            <div className="card border-0 shadow-sm">
                {loading ? (
                    <div className="text-center p-5" role="status">
                        <div className="spinner-border text-primary" />
                        <p className="mt-3 mb-0">Loading employees...</p>
                    </div>
                ) : (
                    <EmployeeTable
                        employees={employees}
                        onDelete={handleDelete}
                        deletingId={deletingId}
                    />
                )}
            </div>

        </main>
    );
}