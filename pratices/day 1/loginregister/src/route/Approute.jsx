import React from 'react'
import Dashboard from '../pages/Dashboard'
import { Route, Routes } from 'react-router-dom'
import Register from '../pages/Register'
import Login from '../pages/Login'

const Approute = () => {
  return (
<>
  <Routes>
    <Route path="/" element={<Register/>}/>
    <Route path="/login" element={<Login/>}/>
    <Route path="/dashboard" element={<Dashboard/>}/>

  </Routes>
</>  )
}

export default Approute