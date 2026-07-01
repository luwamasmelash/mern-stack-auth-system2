import React, { useEffect, useState } from 'react'
import { useAuth } from '../context/authContext'
import axios from 'axios'

export const UserDashBoard = () => {
    const { auth } = useAuth()
    const [profile, setProfile] = useState()
    const [error, setError] = useState()

    useEffect(() => {
        const fetchProfile = async () => {
            if(!auth?.accessToken) return;
            try {
                const res = await axios.get('/api/users/me', {
                    headers: {
                        Authorization: `Bearer ${auth?.accessToken}`
                    }, withCredentials: true
                })
                setProfile(res.data)
                console.log(res.data)
            } catch (error) {
                console.error('Failed to fetch user profile:', error)
                setError('Failed to fetch user profile.')
            }
        }
        fetchProfile();
    }, [auth])

  return (
    <div className='container mx-auto mt-10 p-6'>
        <h2 className='text-2xl font-bold mb-4'>User Dashboard</h2>
        {error && <p className='text-red-500 mb-4'>{error}</p>}
        {profile && (
            <div className='bg-white p-4 rounded shadow'>
                <h2 className='text-xl font-semibold'>Profile Information</h2>
                <h3>
                    <p>
                        <strong>Username:</strong> {profile.username}
                    </p>
                </h3>
                <h3>
                    <p>
                        <strong>Email:</strong> {profile.email}
                    </p>
                </h3>
                <h3>
                    <p>
                        <strong>Role:</strong> {profile.role}
                    </p>
                </h3>
            </div>
        )}
    </div>
  )
}
