import React from 'react'
import { Link, Outlet } from 'react-router-dom'

const Layout = () => {
  return (
    <>
    <nav>
      <Link to={"/"}>TodoCard</Link>
      
    </nav>
    <div>
        <Outlet/>
    </div>
    </>
  )
}

export default Layout
