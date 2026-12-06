import {
  BrowserRouter,
  Routes,
  Route,
  Navigate
} from 'react-router-dom';

import { AuthProvider } from './context/AuthContext';

import Navbar from './components/Navbar';
import ProtectedRoute from './components/ProtectedRoute';

import Login from './pages/Login';
import Signup from './pages/Signup';
import NotFound from './pages/NotFound';

function EmployeePlaceholder() {
  return (
      <div className="container py-5">
        <h1>Employee Management</h1>

        <div className="alert alert-success">
          You have successfully logged in.
        </div>

        <p>The employee dashboard is under development.</p>
      </div>
  );
}

export default function App() {
  return (
      <BrowserRouter>
        <AuthProvider>

          <Navbar />

          <Routes>
            <Route path="/" element={<Navigate to="/employees" replace />} />

            <Route path="/login" element={<Login />} />

            <Route path="/signup" element={<Signup />} />

            <Route element={<ProtectedRoute />}>
              <Route
                  path="/employees"
                  element={<EmployeePlaceholder />}
              />
            </Route>

            <Route path="*" element={<NotFound />} />
          </Routes>

        </AuthProvider>
      </BrowserRouter>
  );
}