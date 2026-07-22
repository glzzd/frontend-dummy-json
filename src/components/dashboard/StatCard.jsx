import React from 'react'

const StatCard = ({title, value, icon:Icon, color}) => {
  return (
    <div className='rounded-xl bg-white p-6 shadow'>
        <div className='flex items-center justify-between'>
            <div>
                <p className='text-sm text-gray-500'>{title}</p>
                <h2 className='mt-2 text-3xl font-bold'>{value}</h2>
            </div>
            <div className={`rounded-full p-4 ${color}`}>
                <Icon size={28} className="text-white"/>
            </div>
        </div>
    </div>
  )
}

export default StatCard