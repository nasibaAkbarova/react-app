import React from 'react'
import { Link, NavLink } from 'react-router-dom'

function Navbar() {
  return (
   <nav className='flex items-center justify-between py-5 px-10 bg-blue-500 text-white '>

    <Link className='text-2xl'>logo</Link>
<div className='flex items-center gap-10'>

    <NavLink to={"/"}>
    Home

    </NavLink>
    <NavLink to={"/about"}>
   About

    </NavLink>
    <NavLink to={"/login"}>
    Login

    </NavLink>
    <NavLink to={"/register"}>
   Register

    </NavLink>
</div>
   
   </nav>
  )
}

export default Navbar
