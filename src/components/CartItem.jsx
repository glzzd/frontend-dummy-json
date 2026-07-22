import React from 'react'
import useCart from '../hooks/useCart'
import { Link } from 'react-router-dom'
import { Minus, Plus, Trash2 } from 'lucide-react'

const CartItem = ({item}) => {
   const {removeFromCart, increaseQuantity, decreaseQuantity} = useCart()
  return (
    <div className='flex items-center justify-between rounded-xl border bg-white p-5 shadow-sm m-4'>
      <div className='flex items-center gap-5'>
        <Link to={`/products/${item.id}`}>
          <img src={item.thumbnail} alt={item.title} className='h-24 w-24 rounded-lg object-cover'/>
        </Link>
        <div>
          <Link to={`/products/${item.id}`} className='text-lg font-semibold hover:text-blue-600'>
          {item.title}
          </Link>
          <p className='mt-2 text-sm text-gray-500'>{item.price} AZN</p>
          <p className='mt-1 text-sm text-gray-500'>Stok: {item.stock} ədəd</p>
        </div>
      </div>
      <div>

        <span className='text-center font-semibold flex items-center gap-5'>Səbətdəki sayı:</span>
        <div className='flex items-center gap-5'>

        <button className='rounded-lg border p-2 hover:bg-gray-100 cursor-pointer' onClick={()=>decreaseQuantity(item.id)}><Minus/></button> 
        <span className='text-2xl font-bold'>{item.quantity}</span>
        <button className='rounded-lg border p-2 hover:bg-gray-100 cursor-pointer' onClick={()=>increaseQuantity(item.id)}><Plus/></button>
        </div>
      </div>
      <div>
        <span className='text-lg font-bold text-blue-600'>Ümumi qiyməti: {Math.round(item.quantity * item.price)} AZN</span>
      </div>
      
      <button className='rounded-lg bg-red-100 p-3 text-red-600 transition hover:bg-red-200 cursor-pointer' onClick={()=>removeFromCart(item.id)}><Trash2/></button>
    </div>
  )
}

export default CartItem