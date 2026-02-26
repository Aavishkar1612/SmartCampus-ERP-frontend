import { Navigate, useLocation } from "react-router-dom"
import { useAuth } from "../context/AuthContext"

export default function ProtectedRoute({ roles = [], children }) {
  const { user, loading } = useAuth()
  const location = useLocation()

  // Wait until auth state is checked
  if (loading) {
    return <div style={{ padding: "20px" }}>Checking authentication...</div>
  }

  // If not logged in
  if (!user) {
    return (
      <Navigate
        to="/"
        replace
        state={{ from: location }}
      />
    )
  }

  // If roles are specified and user role not included
  if (roles.length > 0 && !roles.includes(user.role)) {
    return <Navigate to="/unauthorized" replace />
  }

  return children
}