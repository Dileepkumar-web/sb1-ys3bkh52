'use client'

import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { MoreVertical, Calendar, Phone } from 'lucide-react'
import type { Appointment, Doctor } from '@/lib/types'

interface AppointmentListProps {
  appointments: Appointment[]
  doctors: Doctor[]
  onStatusChange: (appointmentId: string, status: Appointment['status']) => void
  onReschedule: (appointmentId: string, newDateTime: string) => void
}

const statusConfig = {
  booked: { label: 'Booked', color: 'bg-blue-500', textColor: 'text-blue-700', bgColor: 'bg-blue-50' },
  confirmed: { label: 'Confirmed', color: 'bg-green-500', textColor: 'text-green-700', bgColor: 'bg-green-50' },
  completed: { label: 'Completed', color: 'bg-gray-500', textColor: 'text-gray-700', bgColor: 'bg-gray-50' },
  cancelled: { label: 'Cancelled', color: 'bg-red-500', textColor: 'text-red-700', bgColor: 'bg-red-50' },
}

export default function AppointmentList({ 
  appointments, 
  doctors, 
  onStatusChange 
}: AppointmentListProps) {
  const getDoctorName = (doctorId: string) => {
    const doctor = doctors.find(d => d.id === doctorId)
    return doctor ? `Dr. ${doctor.name}` : 'Unknown Doctor'
  }

  const handleStatusChange = (appointmentId: string, status: Appointment['status']) => {
    onStatusChange(appointmentId, status)
  }

  const sortedAppointments = [...appointments].sort((a, b) => 
    new Date(a.dateTime).getTime() - new Date(b.dateTime).getTime()
  )

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold">All Appointments ({appointments.length})</h2>
        <div className="flex gap-2">
          {Object.entries(statusConfig).map(([status, config]) => (
            <Badge key={status} variant="outline">
              {config.label}: {appointments.filter(a => a.status === status).length}
            </Badge>
          ))}
        </div>
      </div>

      {sortedAppointments.length === 0 ? (
        <Card>
          <CardContent className="flex items-center justify-center py-12">
            <div className="text-center">
              <Calendar className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-500">No appointments scheduled</p>
            </div>
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-3">
          {sortedAppointments.map((appointment) => {
            const status = statusConfig[appointment.status]
            return (
              <Card 
                key={appointment.id} 
                className={`${status.bgColor} hover:shadow-md transition-shadow`}
              >
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                        <Calendar className="h-6 w-6 text-blue-600" />
                      </div>
                      
                      <div>
                        <div className="flex items-center gap-2">
                          <h3 className="font-semibold text-gray-900">{appointment.patient.name}</h3>
                          <Badge className={status.color}>
                            {status.label}
                          </Badge>
                        </div>
                        <p className="text-sm text-gray-600">
                          {new Date(appointment.dateTime).toLocaleDateString()} at {' '}
                          {new Date(appointment.dateTime).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})} • 
                          {getDoctorName(appointment.doctorId)}
                        </p>
                        <p className="text-sm text-gray-600">
                          {appointment.patient.age} years • {appointment.patient.gender} • 
                          Duration: {appointment.duration} min
                        </p>
                        <div className="flex items-center gap-2 mt-1">
                          <Phone className="h-3 w-3 text-gray-400" />
                          <span className="text-sm text-gray-600">{appointment.patient.phone}</span>
                        </div>
                        {appointment.notes && (
                          <p className="text-sm text-gray-700 mt-2">
                            <strong>Notes:</strong> {appointment.notes}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="outline" size="sm">
                            Update Status
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent>
                          {Object.entries(statusConfig).map(([key, config]) => (
                            <DropdownMenuItem
                              key={key}
                              onClick={() => handleStatusChange(appointment.id, key as Appointment['status'])}
                            >
                              <div className={`w-2 h-2 rounded-full ${config.color} mr-2`} />
                              {config.label}
                            </DropdownMenuItem>
                          ))}
                        </DropdownMenuContent>
                      </DropdownMenu>

                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon">
                            <MoreVertical className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent>
                          <DropdownMenuItem>
                            Edit Appointment
                          </DropdownMenuItem>
                          <DropdownMenuItem>
                            Reschedule
                          </DropdownMenuItem>
                          <DropdownMenuItem className="text-red-600">
                            Cancel Appointment
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>
      )}
    </div>
  )
}