import React from 'react'
import useWarehouse from '../../manage_zustand/warehouse'

const HeaderAdmin = () => {
  const user = useWarehouse((state)=>state.user)
  return (
    <header className='bg-white h-16 flex items-center justify-between px-6 border-b border-gray-200 shadow-sm'>
      
  
      <h1 className='text-xl font-bold text-indigo-600'>
        Warehouse Management System
      </h1>

   
      <div className='flex items-center gap-6'>
        
       
        <div className='flex items-center gap-4 text-gray-500'>
          
     
          <button className='hover:text-indigo-600 transition-colors duration-200'>
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
            </svg>
          </button>

         
          <button className='relative hover:text-indigo-600 transition-colors duration-200'>
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
            </svg>
      
            <span className="absolute top-0 right-0 block h-2 w-2 rounded-full bg-red-500 ring-2 ring-white"></span>
          </button>
        </div>

  
        <div className='h-8 w-px bg-gray-200'></div>


        <div className='flex items-center gap-3 cursor-pointer group'>
 
          <img 
            src="https://shop.realic.net/cdn/shop/files/birthday_coversquare.jpg?v=1746447297" 
            alt="Profile" 
            className='h-10 w-10 rounded-full object-cover border border-gray-200 group-hover:border-indigo-500 transition-colors'
          />
          
     
          <div className='hidden md:flex items-center gap-2'>
            <span className='text-sm font-semibold text-gray-700 group-hover:text-indigo-600 transition-colors'>{user.email}</span>
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-gray-400 group-hover:text-indigo-600 transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </div>
        </div>

      </div>
    </header>
  )
}

export default HeaderAdmin