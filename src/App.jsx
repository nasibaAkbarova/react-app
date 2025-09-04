import { Route, Routes } from 'react-router-dom'
import Navbar from './components/Navbar'
import { lazy } from 'react'


const Home=lazy(()=>import('./home/Home'))
const Detail=lazy(()=>import('./detail/Detail'))
const About=lazy(()=>import('./about/About'))
const Login=lazy(()=>import('./login/Login'))
const Register=lazy(()=>import('./register/Register'))

function App() {


  return (
    <>
      <Navbar/>
      <Routes>
        <Route path='/' element={<Home/>} />
        <Route path='/detail/:id' element={<Detail/>} />
        <Route path='/about' element={<About/>} />
        <Route path='/login' element={<Login/>} />
        <Route path='/register' element={<Register/>} />
      </Routes>
    </>
  )
}

export default App
