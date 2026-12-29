import { ReactNode } from 'react'
import { Navigate } from 'react-router-dom'

const AdminRoute = ({ children }: { children: ReactNode }) => {
  const role = localStorage.getItem('mrecipesrole')

  return role === 'Admin' ? children : <Navigate to="/admin/login" replace />
}

export default AdminRoute
