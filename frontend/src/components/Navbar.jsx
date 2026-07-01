import React from 'react'
import { useAuth } from '../context/authContext'
import { Link, useNavigate } from 'react-router-dom'
import axios from 'axios'

export const Navbar = () => {
    const {auth, setAuth} = useAuth()
    const navigate = useNavigate()

    const handleLogout = async(req , res) => {
        try {
          await axios.post("/api/auth/logout", {}, {withCredentials: true})
          setAuth(null)
          navigate('/')
          window.location.reload()
        }catch(error) {
           console.log('logging out failed')
        }
    }
  
  return (
   <nav className='bg-gray-800 p-4 text-white'>
      <div className="container mx-auto flex justify-between items-center">
         <Link to='/' className='text-white mr-4'>
          Home
         </Link>
         <div>{auth?.email}</div>
         <div>
            {auth?.accessToken ? (<>
              <button onClick={handleLogout} className='bg-red-600 px-3 py-1 rounded hover:bg-red-700'>Logout</button>
            </>) :
              (<>
              <Link to='/login' className='text-white mr-4'>Login</Link>
              <Link to='/register' className='text-white'>Register</Link>
              </>)
            }
         </div>
      </div>

   </nav>
  )
}