'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Calendar, Clock } from 'lucide-react'
import type { Appointment } from '@/lib/types'

interface AppointmentOverviewProps {
  appointments: Appointment[]
}

export default function AppointmentOverview({ appointments }: AppointmentOverviewProps) {
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  
  const todayAppointments = appointments.filter(apt => {
    const aptDate = new Date(apt.dateTime)
    aptDate.setHours(0, 0, 0, 0)
    return aptDate.getTime() === today.getTime()
  })
  
  const confirmedToday = todayAppointments.filter(apt => apt.status === 'confirmed').length
  
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Calendar className="h-5 w-5" />
          Today's Appointments
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div className="text-center p-3 bg-green-50 rounded-lg">
            <div className="text-2xl font-bold text-green-600">{todayAppointments.length}</div>
            <div className="text-sm text-green-600">Total Today</div>
          </div>
          <div className="text-center p-3 bg-blue-50 rounded-lg">
            <div className="text-2xl font-bold text-blue-600">{confirmedToday}</div>
            <div className="text-sm text-blue-600">Confirmed</div>
          </div>
        </div>
        
        <div className="space-y-2">
          <h4 className="font-medium text-sm">Upcoming Today:</h4>
          {todayAppointments
            .filter(apt => new Date(apt.dateTime) > new Date())
            .slice(0, 3)
            .map((appointment) => (
              <div key={appointment.id} className="flex items-center justify-between text-sm">
                <div>
                  <span className="font-medium">{appointment.patient.name}</span>
                  <div className="flex items-center gap-1 text-xs text-gray-500">
                    <Clock className="h-3 w-3" />
                    {new Date(appointment.dateTime).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                  </div>
                </div>
                <Badge variant="outline">{appointment.status}</Badge>
              </div>
            ))}
          {todayAppointments.filter(apt => new Date(apt.dateTime) > new Date()).length === 0 && (
            <p className="text-sm text-gray-500">No upcoming appointments today</p>
          )}
        </div>
      </CardContent>
    </Card>
  )
}