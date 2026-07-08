import React from 'react'
import useAuth from '../hooks/useAuth'
import { Navigate } from 'react-router-dom'

const PublicRoute = ({children}) => {
 const {loading, isAuthenticated} =useAuth()

  if(loading){
    return <div>Yüklənir...</div>
  }
  
  if(isAuthenticated){
    return <Navigate to="/" replace/>
  }

  return children
}

export default PublicRoute