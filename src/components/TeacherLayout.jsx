import { useNavigate } from "react-router-dom"

export default function TeacherLayout({ children }) {
  const navigate = useNavigate()

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="bg-white p-4 shadow flex justify-between">
        <span>Teacher Panel</span>
        <button onClick={() => navigate("/")}>Logout</button>
      </div>

      <div className="p-6">
        {children}
      </div>
    </div>
  )
}
