import { Routes, Route } from "react-router-dom"
import Login from "./pages/Login"
import ProtectedRoute from "./components/ProtectedRoute"

/* LAYOUTS */
import AdminLayout from "./layouts/AdminLayout"
import TeacherLayout from "./layouts/TeacherLayout"
import ParentLayout from "./layouts/ParentLayout"

/* ================= ADMIN ================= */
import AdminDashboard from "./pages/admin/AdminDashboard"
import Students from "./pages/admin/Students"
import AddStudent from "./pages/admin/AddStudent"
import Notifications from "./pages/admin/Notifications"
import Attendance from "./pages/admin/Attendance"
import Timetable from "./pages/admin/Timetable"
import Elearning from "./pages/admin/Elearning"
import Fees from "./pages/admin/Fees"
import Results from "./pages/admin/Results"
import Analytics from "./pages/admin/Analytics"
import Reports from "./pages/admin/Reports"
import ClassAssign from "./pages/admin/ClassAssign"

/* STUDENT */
import StudentProfile from "./pages/student/StudentProfile"
import DocumentUpload from "./pages/student/DocumentUpload"
import StudentElearning from "./pages/student/StudentElearning"

/* ================= TEACHER ================= */
import TeacherDashboard from "./pages/teacher/TeacherDashboard"
import TeacherAttendance from "./pages/teacher/TeacherAttendance"
import TeacherAssignments from "./pages/teacher/TeacherAssignments"
import TeacherResults from "./pages/teacher/TeacherResults"
import TeacherNotifications from "./pages/teacher/TeacherNotifications"
import TeacherMessages from "./pages/teacher/TeacherMessages"
import MonthlyAttendanceReport from "./pages/teacher/MonthlyAttendanceReport"
import AbsenteeNotification from "./pages/teacher/AbsenteeNotification"
import TeacherElearning from "./pages/teacher/TeacherElearning"
import TeacherTimetable from "./pages/teacher/TeacherTimetable"
import OnlineExam from "./pages/teacher/OnlineExam"

/* ================= PARENT ================= */
import ParentDashboard from "./pages/parent/ParentDashboard"
import ParentAttendance from "./pages/parent/ParentAttendance"
import ParentResults from "./pages/parent/ParentResults"
import ParentFees from "./pages/parent/ParentFees"
import ParentNotifications from "./pages/parent/ParentNotifications"
import ParentAnalytics from "./pages/parent/ParentAnalytics"
import ParentProgress from "./pages/parent/Progress"

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />

      {/* ADMIN */}
      <Route
        path="/admin"
        element={
          <ProtectedRoute role="admin">
            <AdminLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<AdminDashboard />} />
        <Route path="students" element={<Students />} />
        <Route path="students/add" element={<AddStudent />} />
        <Route path="attendance" element={<Attendance />} />
        <Route path="timetable" element={<Timetable />} />
        <Route path="elearning" element={<Elearning />} />
        <Route path="results" element={<Results />} />
        <Route path="fees" element={<Fees />} />
        <Route path="notifications" element={<Notifications />} />
        <Route path="analytics" element={<Analytics />} />
        <Route path="reports" element={<Reports />} />
        <Route path="class-assign" element={<ClassAssign />} />
      </Route>

      {/* TEACHER */}
      <Route
        path="/teacher"
        element={
          <ProtectedRoute role="teacher">
            <TeacherLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<TeacherDashboard />} />
        <Route path="attendance" element={<TeacherAttendance />} />
        <Route path="attendance-report" element={<MonthlyAttendanceReport />} />
        <Route path="absentee-alerts" element={<AbsenteeNotification />} />
        <Route path="assignments" element={<TeacherAssignments />} />
        <Route path="results" element={<TeacherResults />} />
        <Route path="notifications" element={<TeacherNotifications />} />
        <Route path="messages" element={<TeacherMessages />} />
        <Route path="timetable" element={<TeacherTimetable />} />
        <Route path="elearning" element={<TeacherElearning />} />
        <Route path="/teacher/online-exam" element={<OnlineExam />} />
        <Route path="/teacher/timetable" element={<TeacherTimetable />} />


      </Route>

      {/* PARENT */}
      <Route
        path="/parent"
        element={
          <ProtectedRoute role="parent">
            <ParentLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<ParentDashboard />} />
        <Route path="attendance" element={<ParentAttendance />} />
        <Route path="results" element={<ParentResults />} />
        <Route path="fees" element={<ParentFees />} />
        <Route path="notifications" element={<ParentNotifications />} />
        <Route path="analytics" element={<ParentAnalytics />} />
        <Route path="progress" element={<ParentProgress />} />

        {/* STUDENT VIEW */}
        <Route path="student-profile" element={<StudentProfile />} />
        <Route path="documents" element={<DocumentUpload />} />
        <Route path="elearning" element={<StudentElearning />} />
      </Route>
    </Routes>
  )
}
