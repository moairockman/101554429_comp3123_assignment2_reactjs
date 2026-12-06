import { Link } from 'react-router-dom';
import ProfilePicture from './ProfilePicture';

export default function EmployeeTable({
                                          employees,
                                          onDelete,
                                          deletingId
                                      }) {
    if (employees.length === 0) {
        return (
            <div className="text-center py-5">
                <i className="bi bi-people display-4 text-muted" />

                <h4 className="mt-3">No employees found</h4>

                <p className="text-muted">
                    Add an employee or change your search filters.
                </p>
            </div>
        );
    }

    return (
        <div className="table-responsive">
            <table className="table table-hover mb-0">
                <thead className="table-light">
                <tr>
                    <th>Employee</th>
                    <th>Position</th>
                    <th>Department</th>
                    <th>Salary</th>
                    <th>Actions</th>
                </tr>
                </thead>

                <tbody>
                {employees.map(employee => (
                    <tr key={employee._id}>
                        <td>
                            <div className="d-flex align-items-center gap-3">
                                <ProfilePicture
                                    key={employee.profile_picture}
                                    picture={employee.profile_picture}
                                    name={employee.first_name}
                                />

                                <div>
                                    <div className="fw-semibold">
                                        {employee.first_name} {employee.last_name}
                                    </div>

                                    <small className="text-muted">
                                        {employee.email}
                                    </small>
                                </div>
                            </div>
                        </td>

                        <td>{employee.position}</td>

                        <td>
                                <span className="badge bg-primary-subtle text-primary">
                                    {employee.department}
                                </span>
                        </td>

                        <td>
                            {Number(employee.salary).toLocaleString('en-CA', {
                                style: 'currency',
                                currency: 'CAD'
                            })}
                        </td>

                        <td>
                            <div className="d-flex gap-2">
                                <Link
                                    to={`/employees/${employee._id}`}
                                    className="btn btn-outline-primary btn-sm"
                                >
                                    View
                                </Link>

                                <Link
                                    to={`/employees/${employee._id}/edit`}
                                    className="btn btn-outline-secondary btn-sm"
                                >
                                    Edit
                                </Link>

                                <button
                                    className="btn btn-outline-danger btn-sm"
                                    disabled={Boolean(deletingId)}
                                    onClick={() => onDelete(employee)}
                                >
                                    {deletingId === employee._id
                                        ? 'Deleting...'
                                        : 'Delete'}
                                </button>
                            </div>
                        </td>
                    </tr>
                ))}
                </tbody>
            </table>
        </div>
    );
}