import { Routes, Route, Navigate } from "react-router-dom";
import Login from "../pages/Login";
import { useAuth } from "../context/AuthContext";

/* Admin Pages */
import AdminLayout from "../pages/admin/AdminLayout";
import AdminDashboard from "../pages/admin/AdminDashboard";
import Students from "../pages/admin/Students";
import Attendance from "../pages/admin/Attendance";
import Timetable from "../pages/admin/Timetable";
import Elearning from "../pages/admin/Elearning";
import Results from "../pages/admin/Results";
import Fees from "../pages/admin/Fees";
import Notifications from "../pages/admin/Notifications";
import Analytics from "../pages/admin/Analytics";
import FeeReminders from "../pages/admin/FeeReminders";

const PrivateRoute = ({ children }) => {
  const { user } = useAuth();
  return user ? children : <Navigate to="/" />;
};

export default function AppRoutes() {
  return (
    <Routes>
      {/* Login */}
      <Route path="/" element={<Login />} />

      {/* Admin Routes */}
      <Route
        path="/admin"
        element={
          <PrivateRoute>
            <AdminLayout />
          </PrivateRoute>
        }
      >
        <Route index element={<AdminDashboard />} />
        <Route path="students" element={<Students />} />
        <Route path="attendance" element={<Attendance />} />
        <Route path="timetable" element={<Timetable />} />
        <Route path="elearning" element={<Elearning />} />
        <Route path="results" element={<Results />} />
        <Route path="fees" element={<Fees />} />
        <Route path="notifications" element={<Notifications />} />
        <Route path="analytics" element={<Analytics />} />
        <Route path="fee-reminders" element={<FeeReminders />} />

      </Route>
    </Routes>
  );
}
