import { Outlet } from "react-router-dom"
import ParentSidebar from "../pages/parent/ParentSidebar"

export default function ParentLayout() {
  return (
    <div className="flex">
      <ParentSidebar />
      <div className="flex-1 p-6 bg-gray-100 min-h-screen">
        <Outlet />
      </div>
    </div>
  )
}
