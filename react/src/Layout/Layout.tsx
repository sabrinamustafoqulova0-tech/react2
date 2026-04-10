import React from 'react'
import { Link, Outlet } from 'react-router-dom'

const Layout = () => {
  return (
    <>
     <nav className='p-[100px] text-[20px] flex py-[10px] border-b-2 gap-5'>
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
