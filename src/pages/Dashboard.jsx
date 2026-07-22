import React, { useEffect, useState } from 'react'
import useAuth from '../hooks/useAuth'
import { getDashboardData } from '../api/dashboardService'
import StatCard from '../components/dashboard/StatCard'
import { Boxes, LayoutGrid, ShoppingCart, Users } from 'lucide-react'
import TopPriceChart from '../components/dashboard/TopPriceChart'
import DemoPie from '../components/dashboard/DemoPie'

const Dashboard = () => {
    const {user}=useAuth()

    const [dashboard, setDashboard] = useState(null)
    const [loading, setLoading] = useState(true)


    const fetchDashboard = async () =>{
      try {
        const data = await getDashboardData();
        setDashboard(data)
      } catch (error) {
        console.log(error);
        
      } finally {
        setLoading(false)
      }
    }

    useEffect(()=>{
      fetchDashboard()
    },[])

    if(loading){
      return (
        <div className='flex h-[70vh] items-center justify-center'>
          Yüklənir... 
        </div>
      )
    }

    const categories = [
      ...new Set(dashboard.products.products.map((item)=>item.category))
    ]
 


  return (
    <div className='space-y-8 flex flex-col'>
      <div>

        <div>
          <h1 className='text-3xl font-bold'>
            Məlumat lövhəsi
          </h1>
          <p>Xoş gəlmişsiniz, {`${user.firstName}`}!</p>
        </div>
        <div className='grid gap-5 md:grid-cols-4'>
          <StatCard title="Məhsul sayı" value={dashboard.products.total} icon={Boxes} color="bg-blue-600"/>
          <StatCard title="İstifadəçi sayı" value={dashboard.users.total} icon={Users} color="bg-green-600"/>
          <StatCard title="Səbət sayı" value={dashboard.carts.total} icon={ShoppingCart} color="bg-orange-600"/>
          <StatCard title="Kateqoriya sayı" value={categories.length} icon={LayoutGrid} color="bg-purple-600"/>
        </div>
      </div>
      <div>

        <TopPriceChart products={dashboard.products.products}/>
        <DemoPie />
      </div>
    </div>
  )
}

export default Dashboard