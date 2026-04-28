import { Outlet, useLocation } from "react-router-dom";
import { useMemo } from "react";
import AdminSidebar from "../pages/admin/AdminSidebar";

/* ================= PAGE TITLE CONFIG ================= */
const PAGE_TITLES = [
  { path: "/admin/students", title: "Student Management" },
  { path: "/admin/attendance", title: "Attendance Management" },
  { path: "/admin/fees", title: "Fees Management" },
  { path: "/admin/results", title: "Results" },
  { path: "/admin/analytics", title: "Analytics" },
  { path: "/admin/timetable", title: "Timetable" },
  { path: "/admin/notifications", title: "Notifications" },
  { path: "/admin/elearning", title: "E-Learning" },
  { path: "/admin", title: "Admin Dashboard" },
];

/* ================= TOP BAR ================= */
function TopBar({ title }) {
  return (
    <header className="bg-white border-bottom px-4 py-2 d-flex justify-content-between align-items-center">
      
      {/* Left */}
      <h5 className="mb-0 fw-semibold text-dark">
        {title}
      </h5>

      {/* Right */}
      <div className="d-flex align-items-center gap-3">
        <span className="text-muted small">
          Welcome, Admin
        </span>

        <div
          className="d-flex align-items-center justify-content-center rounded-circle bg-primary bg-opacity-10"
          style={{ width: "36px", height: "36px" }}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="18"
            height="18"
            fill="none"
            viewBox="0 0 24 24"
            stroke="#0d6efd"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M12 4l7 4v4c0 5-3.5 9-7 10-3.5-1-7-5-7-10V8l7-4z"
            />
          </svg>
        </div>
      </div>
    </header>
  );
}

/* ================= MAIN LAYOUT ================= */
export default function AdminLayout() {
  const location = useLocation();

  /* ===== Smart Route Matching ===== */
  const pageTitle = useMemo(() => {
    const match = PAGE_TITLES.find((route) =>
      location.pathname.startsWith(route.path)
    );
    return match?.title || "Admin Dashboard";
  }, [location.pathname]);

  return (
    <div className="layout d-flex">
      
      {/* Sidebar */}
      <AdminSidebar />

      {/* Main Content */}
      <div className="flex-grow-1">
        
        {/* TopBar */}
        <TopBar title={pageTitle} />

        {/* Page Content */}
        <main className="container-fluid py-4">
          <Outlet />
        </main>

      </div>
    </div>
  );
}