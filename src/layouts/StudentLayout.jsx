import { Outlet } from "react-router-dom"
import StudentSidebar from "../pages/student/StudentSidebar"

export default function StudentLayout() {
  return (
    <div className="flex min-h-screen bg-gray-100">
      <StudentSidebar />

      <main className="flex-1 p-6">
        <Outlet />
      </main>
    </div>
  )
}
