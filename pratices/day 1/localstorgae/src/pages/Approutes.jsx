import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Login from './Login'
import Register from './Register'
import Dashboard from './Dashboard'
import Count from './Count'

const Approutes = () => {
  return (
<Routes>

    <Route path="/" element={<Register/>}/>
    <Route path="/login" element={<Login/>}/>
    <Route path="/dashboard" element={<Dashboard/>}/>
     <Route path="/count" element={<Count/>}/>




</Routes>  )
}

export default Approutes