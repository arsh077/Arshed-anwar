import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { DataProvider } from './context/DataContext';
import DashboardLayout from './layouts/DashboardLayout';
import LoginPage from './pages/LoginPage';
import AdminDashboard from './pages/admin/Dashboard';
import EmployeeManagement from './pages/admin/EmployeeManagement';
import ManagerDashboard from './pages/manager/Dashboard';
import EmployeeDashboard from './pages/employee/Dashboard';
import AttendanceHistory from './pages/employee/AttendanceHistory';
import LeaveRequestPage from './pages/employee/LeaveRequest';

// Placeholders for missing components
const NotFound = () => <div className="p-8 text-center"><h1 className="text-2xl font-bold">404 - Not Found</h1></div>;
const Unauthorized = () => <div className="p-8 text-center"><h1 className="text-2xl font-bold text-red-600">Unauthorized</h1></div>;

// Protected Route Component
const ProtectedRoute = ({ children, allowedRoles }: { children: React.ReactNode, allowedRoles?: string[] }) => {
  const { user, isLoading } = useAuth();

  if (isLoading) return <div>Loading...</div>;

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (allowedRoles && !allowedRoles.includes(user.role)) {
    return <Unauthorized />;
  }

  return <>{children}</>;
};

const AppRoutes = () => {
    const { user } = useAuth();

    return (
        <Routes>
            <Route path="/login" element={!user ? <LoginPage /> : <Navigate to="/" replace />} />

            <Route path="/" element={<ProtectedRoute><DashboardLayout /></ProtectedRoute>}>
                {/* Redirect root to role specific dashboard */}
                <Route index element={
                    !user ? <Navigate to="/login" replace /> :
                    user.role === 'ADMIN' ? <Navigate to="/admin" replace /> :
                    user.role === 'MANAGER' ? <Navigate to="/manager" replace /> :
                    <Navigate to="/employee" replace />
                } />

                {/* Admin Routes */}
                <Route path="admin" element={<ProtectedRoute allowedRoles={['ADMIN']}><AdminDashboard /></ProtectedRoute>} />
                <Route path="admin/employees" element={<ProtectedRoute allowedRoles={['ADMIN']}><EmployeeManagement /></ProtectedRoute>} />
                <Route path="admin/attendance" element={<ProtectedRoute allowedRoles={['ADMIN']}><div>All Attendance</div></ProtectedRoute>} />
                <Route path="admin/leaves" element={<ProtectedRoute allowedRoles={['ADMIN']}><div>All Leaves</div></ProtectedRoute>} />
                <Route path="admin/reports" element={<ProtectedRoute allowedRoles={['ADMIN']}><div>Reports</div></ProtectedRoute>} />

                {/* Manager Routes */}
                <Route path="manager" element={<ProtectedRoute allowedRoles={['MANAGER']}><ManagerDashboard /></ProtectedRoute>} />
                <Route path="manager/team" element={<ProtectedRoute allowedRoles={['MANAGER']}><div>Team View</div></ProtectedRoute>} />
                <Route path="manager/approvals" element={<ProtectedRoute allowedRoles={['MANAGER']}><div>Approvals</div></ProtectedRoute>} />

                {/* Employee Routes */}
                <Route path="employee" element={<ProtectedRoute allowedRoles={['EMPLOYEE', 'MANAGER', 'ADMIN']}><EmployeeDashboard /></ProtectedRoute>} />
                <Route path="employee/attendance" element={<ProtectedRoute allowedRoles={['EMPLOYEE', 'MANAGER', 'ADMIN']}><AttendanceHistory /></ProtectedRoute>} />
                <Route path="employee/leaves" element={<ProtectedRoute allowedRoles={['EMPLOYEE', 'MANAGER', 'ADMIN']}><LeaveRequestPage /></ProtectedRoute>} />

                {/* Shared */}
                <Route path="profile" element={<div>Profile Page</div>} />
            </Route>

            <Route path="*" element={<NotFound />} />
        </Routes>
    );
}

const App: React.FC = () => {
  return (
    <BrowserRouter>
      <AuthProvider>
        <DataProvider>
            <AppRoutes />
        </DataProvider>
      </AuthProvider>
    </BrowserRouter>
  );
};

export default App;
