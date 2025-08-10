'use client'

import { useState } from 'react'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { 
  LayoutDashboard, 
  Users, 
  Calendar, 
  Clock, 
  LogOut,
  Stethoscope,
  ChevronRight
} from 'lucide-react'

const navigation = [
  { 
    name: 'Dashboard', 
    href: '/dashboard', 
    icon: LayoutDashboard,
    gradient: 'from-blue-500 to-purple-600',
    bgGradient: 'from-blue-50 to-purple-50'
  },
  { 
    name: 'Doctors', 
    href: '/dashboard/doctors', 
    icon: Users,
    gradient: 'from-emerald-500 to-teal-600',
    bgGradient: 'from-emerald-50 to-teal-50'
  },
  { 
    name: 'Queue', 
    href: '/dashboard/queue', 
    icon: Clock,
    gradient: 'from-orange-500 to-red-600',
    bgGradient: 'from-orange-50 to-red-50'
  },
  { 
    name: 'Appointments', 
    href: '/dashboard/appointments', 
    icon: Calendar,
    gradient: 'from-pink-500 to-rose-600',
    bgGradient: 'from-pink-50 to-rose-50'
  },
]

export default function Sidebar() {
  const pathname = usePathname()
  const router = useRouter()
  const [hoveredItem, setHoveredItem] = useState<string | null>(null)

  const handleLogout = () => {
    try {
      localStorage.removeItem('token')
      localStorage.removeItem('user')
      router.push('/')
    } catch (error) {
      console.log('Logout error:', error)
      router.push('/')
    }
  }

  return (
    <div className="fixed inset-y-0 left-0 z-50 w-64 bg-gradient-to-b from-white via-sky-50/30 to-pink-50/30 shadow-2xl border-r border-gradient-to-b from-sky-200/50 to-pink-200/50 backdrop-blur-sm">
      <div className="flex flex-col h-full">
        <div className="flex items-center gap-3 px-6 py-6 border-b border-gradient-to-r from-sky-200/50 to-pink-200/50 bg-gradient-to-r from-sky-50/50 to-pink-50/50">
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-r from-sky-400 to-pink-400 rounded-full blur-sm opacity-75"></div>
            <div className="relative w-10 h-10 bg-gradient-to-r from-sky-500 to-pink-500 rounded-full flex items-center justify-center shadow-lg">
              <Stethoscope className="h-5 w-5 text-white" />
            </div>
          </div>
          <div>
            <h1 className="text-xl font-bold bg-gradient-to-r from-sky-600 to-pink-600 bg-clip-text text-transparent">
              DileepDesk
            </h1>
            <p className="text-xs text-gray-600 font-medium">Dileep Front Desk</p>
          </div>
        </div>

        <nav className="flex-1 px-4 py-8 space-y-3">
          {navigation.map((item) => {
            const isActive = pathname === item.href
            const isHovered = hoveredItem === item.name
            return (
              <Link key={item.name} href={item.href} className="block">
                <div
                  className={cn(
                    'group relative w-full p-3 rounded-xl transition-all duration-300 cursor-pointer overflow-hidden',
                    isActive
                      ? `bg-gradient-to-r ${item.gradient} text-white shadow-lg transform scale-105`
                      : `hover:bg-gradient-to-r ${item.bgGradient} hover:shadow-md hover:transform hover:scale-102 text-gray-700`
                  )}
                  onMouseEnter={() => setHoveredItem(item.name)}
                  onMouseLeave={() => setHoveredItem(null)}
                >
                  {/* Animated background for active state */}
                  {isActive && (
                    <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  )}
                  
                  <div className="relative flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className={cn(
                        'p-2 rounded-lg transition-all duration-300',
                        isActive 
                          ? 'bg-white/20 shadow-inner' 
                          : `bg-gradient-to-r ${item.gradient} bg-opacity-10 group-hover:bg-opacity-20`
                      )}>
                        <item.icon className={cn(
                          'h-5 w-5 transition-all duration-300',
                          isActive 
                            ? 'text-white' 
                            : `bg-gradient-to-r ${item.gradient} bg-clip-text text-transparent group-hover:scale-110`
                        )} />
                      </div>
                      <span className={cn(
                        'font-semibold transition-all duration-300',
                        isActive ? 'text-white' : 'text-gray-700 group-hover:text-gray-900'
                      )}>
                        {item.name}
                      </span>
                    </div>
                    
                    {/* Arrow indicator */}
                    <ChevronRight className={cn(
                      'h-4 w-4 transition-all duration-300',
                      isActive 
                        ? 'text-white opacity-100 transform translate-x-0' 
                        : 'text-gray-400 opacity-0 group-hover:opacity-100 group-hover:transform group-hover:translate-x-1'
                    )} />
                  </div>
                  
                  {/* Bottom border accent */}
                  <div className={cn(
                    'absolute bottom-0 left-0 h-0.5 bg-gradient-to-r transition-all duration-300',
                    isActive 
                      ? 'w-full bg-white/30' 
                      : `w-0 group-hover:w-full ${item.gradient}`
                  )}></div>
                </div>
              </Link>
            )
          })}
        </nav>

        <div className="p-4 border-t border-gradient-to-r from-sky-200/50 to-pink-200/50 bg-gradient-to-r from-sky-50/30 to-pink-50/30">
          <div
            onClick={handleLogout}
            className="group w-full p-3 rounded-xl border-2 border-red-200 hover:border-red-300 bg-gradient-to-r from-red-50 to-pink-50 hover:from-red-100 hover:to-pink-100 transition-all duration-300 cursor-pointer hover:shadow-lg hover:transform hover:scale-105"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-red-100 group-hover:bg-red-200 transition-all duration-300">
                  <LogOut className="h-4 w-4 text-red-600 group-hover:scale-110 transition-transform duration-300" />
                </div>
                <span className="font-semibold text-red-600 group-hover:text-red-700 transition-colors duration-300">
                  Logout
                </span>
              </div>
              <ChevronRight className="h-4 w-4 text-red-400 opacity-0 group-hover:opacity-100 group-hover:transform group-hover:translate-x-1 transition-all duration-300" />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}