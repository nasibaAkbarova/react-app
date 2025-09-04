import React from 'react'
import { ichimliklar } from '../dats/ichmliklar'
import Card from './Card'
import { Link } from 'react-router-dom'

function Home() {
  

  return (
    <div className='py-10 px-10  grid grid-cols-5 gap-5 '>
    
      {
        ichimliklar.map((item) => (
          <  Card key={item.id} item={item} />
        ))
      }
      <div>
        <p> Oldin ham royhatdan otganmisiz  
            <Link to={"register"} className='text-blue-600 ' > Register</Link></p>
      </div>
    </div>
  )
}

export default Home