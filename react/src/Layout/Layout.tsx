import React from 'react'
import { Link, Outlet } from 'react-router-dom'

const Layout = () => {
  return (
    <>
    <nav className='flex justify-center gap-[300px] p-2 text-2xl border-b-2'>
      <Link to={"/"}>Home</Link>
      <Link to={"/todo"}>Todo</Link>
    </nav>
    <div>
        <Outlet/>
    </div>
    </>
  )
}

export default Layout
