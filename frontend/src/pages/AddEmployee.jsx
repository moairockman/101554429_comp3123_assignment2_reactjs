import { useNavigate } from 'react-router-dom';
import EmployeeForm from '../components/EmployeeForm';
import { createEmployee } from '../api/employeeApi';

export default function AddEmployee() {
    const navigate = useNavigate();

    const handleSubmit = async data => {
        const employee = await createEmployee(data);

        navigate(`/employees/${employee._id}`, {
            replace: true,
            state: {
                success: 'Employee created successfully.'
            }
        });
    };

    return (
        <main className="container py-4">
            <h1 className="fw-bold">Add Employee</h1>

            <p className="text-muted">
                Create a new employee record.
            </p>

            <EmployeeForm
                onSubmit={handleSubmit}
                buttonText="Add Employee"
            />
        </main>
    );
}