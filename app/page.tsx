'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import LoginForm from '@/components/auth/LoginForm'

export default function Home() {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const router = useRouter()

  useEffect(() => {
    const checkAuth = () => {
      try {
        if (typeof window !== 'undefined') {
          const token = localStorage.getItem('token')
          if (token) {
            setIsAuthenticated(true)
            router.push('/dashboard')
            return
          }
        }
      } catch (error) {
        console.log('Auth check error:', error)
      }
      setIsLoading(false)
    }
    
    checkAuth()
  }, [router])

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-sky-100 via-pink-50 to-sky-200 flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  if (isAuthenticated) {
    return null
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-100 via-pink-50 to-sky-200 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full">
        <div className="absolute top-20 left-20 w-32 h-32 bg-pink-200 rounded-full opacity-30 animate-pulse"></div>
        <div className="absolute top-40 right-32 w-24 h-24 bg-sky-300 rounded-full opacity-40 animate-bounce"></div>
        <div className="absolute bottom-32 left-1/4 w-20 h-20 bg-pink-300 rounded-full opacity-25"></div>
        <div className="absolute bottom-20 right-20 w-28 h-28 bg-sky-200 rounded-full opacity-35"></div>
      </div>
      
      <div className="flex items-center justify-center min-h-screen p-4">
        <div className="w-full max-w-md relative z-10">
          <div className="text-center mb-8 animate-fade-in">
            <div className="mb-4">
              <div className="w-20 h-20 bg-gradient-to-r from-sky-400 to-pink-400 rounded-full mx-auto flex items-center justify-center shadow-lg">
                <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                </svg>
              </div>
            </div>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-sky-600 to-pink-600 bg-clip-text text-transparent mb-3">
              Dileep Front Desk
            </h1>
            <p className="text-gray-700 text-lg font-medium">
              Professional Front Desk Management System
            </p>
            <div className="w-24 h-1 bg-gradient-to-r from-sky-400 to-pink-400 mx-auto mt-3 rounded-full"></div>
          </div>
          <LoginForm />
        </div>
      </div>
    </div>
  )
}