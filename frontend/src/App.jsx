import React from 'react'
import { Navbar } from './components/Navbar'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { AuthProvider } from './context/authContext'
import { Login } from './pages/Login'
import { Register } from './pages/Register'
import PrivateRoute from './pages/PrivateRoute'
import { AdminDashboard } from './pages/AdminDashboard'
import { UserDashBoard } from './pages/UserDashBoard'
import { PublicRoute } from './pages/PublicRoute'

export const App = () => {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Navbar />
        <Routes>
          <Route path='/login' element={<PublicRoute><Login /></PublicRoute>} />
          <Route path='/register' element={<PublicRoute><Register /></PublicRoute>} />
          <Route path='/' element={<PrivateRoute>
            {(auth) => 
            auth.role === 'admin' ? <AdminDashboard /> : <UserDashBoard />}
          </PrivateRoute>} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  )
}
