import { Link, Outlet } from 'react-router-dom'
import React from 'react'

const Layout = () => {
  return (
    <>
     <nav className='px-[100px] border-b-2 py-[20px] text-2xl gap-16 flex'>
        <Link to={"/"}>Home</Link>
        <Link to={"/card"}>Card</Link>
     </nav> 
     <div>
        <Outlet/>
     </div>
    </>
  )
}

export default Layout
