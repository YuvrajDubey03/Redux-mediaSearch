import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
      <div className='flex justify-between items-center  px-10 py-6 bg-(--c2) '>
            <Link to='/' className='text-2xl font-medium'>Media Search</Link>
      <div className='flex gap-4  items-center'>
           <Link  className='text-base font-medium bg-(--c4) text-(--c1) rounded px-4 py-2 ' to='/' >Search   </Link>
           <Link className='text-base font-medium bg-(--c4) text-(--c1) rounded px-4 py-2 ' to='/collection'>Collection</Link>
      </div>
        </div>
  )
}

export default Navbar
