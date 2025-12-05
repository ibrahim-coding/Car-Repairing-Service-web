import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Home from './pages/home/home'
import LoginForm from './pages/login/login'
import SignupForm from './pages/signup/signup'
import ApoiintPage from './pages/apointmentPage/ApoiintPage'
import ServiceDetails from './pages/Serv/Service.Details'

function App() {


  return (
    <>

    <BrowserRouter>
    <Routes>
      <Route path='/' element={<Home/>}/>
      <Route path='/login' element={<LoginForm/>}/>
      <Route path='/signup'element={<SignupForm/>}/>
      <Route path="/service/:index" element={<ServiceDetails/>}/>
      

    </Routes>
    </BrowserRouter>
     </>
  )
}

export default App
