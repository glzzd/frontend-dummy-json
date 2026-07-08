import React from 'react'
import useAuth from '../hooks/useAuth'

const Dashboard = () => {
    const {user}=useAuth()
  return (
    <div className='p-10'>
        <h1 className='text-4xl font-bold'>Məlumat Lövhəsi</h1>
        <p className='mt-4'>Xoş gəldin, {user?.firstName}</p>
    </div>
  )
}

export default Dashboard