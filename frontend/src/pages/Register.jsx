import axios from 'axios'
import React, { useState } from 'react'
import { useAuth } from '../context/authContext'
import { useNavigate } from 'react-router-dom'

export const Register = () => {
    const [form, setForm] = useState({
        username: '',
        email: '',
        password: '',
    })
    const [error, setError] = useState(null)
    const navigate = useNavigate()


    const handleRegister = async (e) => {
        e.preventDefault()
        try {
            await axios.post('/api/auth/register', form, {
                withCredentials: true
            }) 
            navigate('/login')
        } catch (error) {
            console.log('Register failed. Please check your credientials')
            setError(error.message)
        }
    }

    return (
        <div className='max-w-md mx-auto mt-10 p-6 bg-white rounded-lg shadow-xl'>
            <h2 className='text-2xl font-bold mb-4'>Register</h2>
            {error && <p className='text-sm text-red-500'>{error}</p>}
            <form className='space-y-4'>
                <div>
                    <input
                        type="username"
                        placeholder='Username'
                        value={form.username}
                        onChange={(e) => setForm({ ...form, username: e.target.value })}
                        required
                        className='w-full p-2 border rounded'
                    />
                </div>
                <div>
                    <input
                        type="email"
                        placeholder='Email'
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        required
                        className='w-full p-2 border rounded'
                    />
                </div>
                <div>
                    <input
                        type="password"
                        placeholder='Password'
                        value={form.password}
                        onChange={(e) => setForm({ ...form, password: e.target.value })}
                        required
                        className='w-full p-2 border rounded'
                    />
                </div>
                <button onClick={handleRegister} className='w-full bg-blue-600 text-white p-2 rounded hover:bg-blue-700'>
                    Register
                </button>
            </form>
        </div>
    )
}
