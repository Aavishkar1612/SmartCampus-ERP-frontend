import { Outlet, useLocation } from "react-router-dom"
import { useState } from "react"
import TeacherSidebar from "../pages/teacher/TeacherSidebar"

export default function TeacherLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const location = useLocation()

  // Dynamic page titles
  const getPageTitle = () => {
    if (location.pathname.includes("dashboard")) return "Teacher Dashboard"
    if (location.pathname.includes("students")) return "My Students"
    if (location.pathname.includes("attendance")) return "Attendance"
    if (location.pathname.includes("results")) return "Results"
    if (location.pathname.includes("timetable")) return "Timetable"
    if (location.pathname.includes("elearning")) return "E-Learning"
    if (location.pathname.includes("notifications")) return "Notifications"

    return "Teacher Panel"
  }

  return (
    <div className="flex min-h-screen bg-gray-100">
      
      {/* Sidebar */}
<div
  className={`bg-slate-900 text-white min-h-screen transition-all duration-300 ${
    sidebarOpen ? "w-64" : "w-20"
  }`}
>
  <TeacherSidebar />
</div>


      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        
        {/* Top Bar */}
        <div className="sticky top-0 z-10 h-14 bg-white shadow flex items-center justify-between px-6">
          
          <div className="flex items-center gap-4">
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="text-gray-600 hover:text-gray-900 text-xl"
            >
              ☰
            </button>

            <h1 className="text-lg font-semibold text-gray-700">
              {getPageTitle()}
            </h1>
          </div>

          {/* Right side */}
          <div className="flex items-center gap-4">
            <span className="text-sm text-gray-600">Welcome, Teacher</span>

            <div className="w-9 h-9 flex items-center justify-center rounded-full bg-indigo-100">
              🎓
            </div>
          </div>
        </div>

        {/* Page Content */}
        <main className="flex-1 p-6 overflow-y-auto">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
