import React, { use } from 'react'
import useAuth from '../hooks/useAuth'
import { Mail, Phone, User } from 'lucide-react';

const Profile = () => {
    const { user } = useAuth()
    console.log(user);
    
    if(!user){
        return (
            <div className='flex h-[70vh] items-center justify-center'>
                İstifadəçi tapılmadı
            </div>
        )
    }
    
  return (
    <div>
        <div className='rounded-2xl bg-white shadow'>
            {/* COVER */}
            <div className='h-40 bg-gradient-to-r from-blue-600 to-red-600'></div>

            {/* PROFILE */}
            <div className='relative px-8 pb-8' >
                <img src="https://randomuser.me/api/portraits/women/90.jpg" alt={user.firstName} className='absolute -top-16 h-32 w-32 rounded-full border-4 border-white object-cover  bg-white'/>
                <div className='pt-20'>
                    <h1 className='text-3xl font-bold'>{user.firstName} {user.lastName}</h1>
                    <p className='text-gray-500'>@{user.username}</p>
                </div>

                <div className='mt-10 grid gap-5 md:grid-cols-2'>
                    <div className='flex items-center gap-4 rounded-xl border p-4' >
                        <Mail className='text-blue-600'/>
                        <div >
                            <p>E-mail:</p>
                            <p>{user.email}</p>
                        </div>
                       
                    </div>
                     <div className='flex items-center gap-4 rounded-xl border p-4' >
                        <Phone className='text-blue-600'/>
                        <div >
                            <p>Telephone:</p>
                            <p>{user.phone}</p>
                        </div>
                       
                    </div>

                     <div className='flex items-center gap-4 rounded-xl border p-4' >
                        <User className='text-blue-600'/>
                        <div >
                            <p>Cinsi:</p>
                            <p>{user.gender}</p>
                        </div>
                       
                    </div>
                </div>

            </div>
        </div>

    </div>
  )
}

export default Profile