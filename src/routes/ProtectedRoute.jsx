import React from 'react'
import useAuth from '../hooks/useAuth'
import { Navigate } from 'react-router-dom'

const ProtectedRoute = ({children}) => {
  const {loading, isAuthenticated} =useAuth()

  if(loading){
    return <div>Yüklənir...</div>
  }
  
  if(!isAuthenticated){
    return <Navigate to="/login" replace/>
  }

  return children
}

export default ProtectedRoute