import React from 'react'
import { Route, Routes, Navigate } from 'react-router-dom'
import Login from './components/login'
import Singup from './pages/singup'

const App = () => {
  return (
    <div>
      <Routes>

        <Route path="/" element={<Login />} />
        

        <Route path="/login" element={<Login />} />
        

        <Route path="/singup" element={<Singup />} />
        

        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </div>
  )
}

export default App