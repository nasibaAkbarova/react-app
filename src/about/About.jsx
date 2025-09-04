import React from 'react'
import { useNavigate } from 'react-router-dom'

function About() {
  const navigate =useNavigate()
  
  const gotoPage = () => {
    navigate("/")
   
  }
  return (
    <div className='py-5 px-10'>
      <h1>About sahifasi</h1>
      <button
        onClick={gotoPage}
        className='py-2 px-2 border bg-blue-700 rounded text-white mt-3 hover:bg-pink-600'>
        kiritish
      </button>
    </div>
  )
}

export default About
