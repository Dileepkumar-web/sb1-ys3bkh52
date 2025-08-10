'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Eye, EyeOff, LogIn } from 'lucide-react'

export default function LoginForm() {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const router = useRouter()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    try {
      if (username === 'frontdesk' && password === 'clinic2024') {
        if (typeof window !== 'undefined') {
          const mockToken = 'demo-jwt-token'
          localStorage.setItem('token', mockToken)
          localStorage.setItem('user', JSON.stringify({
            id: '1',
            username: 'frontdesk',
            name: 'Front Desk Staff',
            role: 'staff'
          }))
        }
        router.push('/dashboard')
      } else {
        setError('Invalid credentials. Use: frontdesk / clinic2024')
      }
    } catch (error) {
      setError('Login failed. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <Card className="w-full shadow-2xl bg-white/90 backdrop-blur-sm border-0 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-sky-50/50 to-pink-50/50"></div>
      <CardHeader className="text-center">
        <CardTitle className="flex items-center justify-center gap-2 relative z-10">
          <LogIn className="h-5 w-5" />
          Staff Login
        </CardTitle>
      </CardHeader>
      <CardContent className="relative z-10">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="username">Username</Label>
            <Input
              id="username"
              type="text"
              placeholder="Enter your username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="border-sky-200 focus:border-sky-400 focus:ring-sky-400"
              required
            />
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="password">Password</Label>
            <div className="relative">
              <Input
                id="password"
                type={showPassword ? 'text' : 'password'}
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="border-sky-200 focus:border-sky-400 focus:ring-sky-400"
                required
              />
              <Button
                type="button"
                variant="ghost"
                size="sm"
                className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? (
                  <EyeOff className="h-4 w-4" />
                ) : (
                  <Eye className="h-4 w-4" />
                )}
              </Button>
            </div>
          </div>

          {error && (
            <div className="p-3 bg-red-50 border border-red-200 rounded-lg">
              <p className="text-sm text-red-600">{error}</p>
            </div>
          )}

          <Button 
            type="submit" 
            className="w-full bg-gradient-to-r from-sky-500 to-pink-500 hover:from-sky-600 hover:to-pink-600 text-white font-semibold py-3 rounded-lg shadow-lg transform transition-all duration-200 hover:scale-105" 
            disabled={loading}
          >
            {loading ? 'Signing in...' : 'Sign In'}
          </Button>
        </form>

        <div className="mt-6 p-4 bg-gradient-to-r from-sky-50 to-pink-50 rounded-lg border border-sky-200/50">
          <p className="text-sm text-gray-700 font-medium">
            <strong>Demo Credentials:</strong><br />
            <span className="text-sky-600">Username:</span> frontdesk<br />
            <span className="text-pink-600">Password:</span> clinic2024
          </p>
        </div>
      </CardContent>
    </Card>
  )
}