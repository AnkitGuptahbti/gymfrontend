import { Navigate } from 'react-router-dom'
import { useAuthStore } from '../stores/authStore'

export const ProtectedRoute = ({ children }) => {
  const { token } = useAuthStore()

  if (!token) {
    return <Navigate to="/login" replace />
  }

  return children
}

export const PublicRoute = ({ children }) => {
  const { token } = useAuthStore()

  if (token) {
    return <Navigate to="/dashboard" replace />
  }

  return children
}
