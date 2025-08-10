'use client'

import { useState } from 'react'
import { Calendar } from '@/components/ui/calendar'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { CalendarDays } from 'lucide-react'
import type { Appointment, Doctor } from '@/lib/types'

interface AppointmentCalendarProps {
  appointments: Appointment[]
  doctors: Doctor[]
  onStatusChange: (appointmentId: string, status: Appointment['status']) => void
  onReschedule: (appointmentId: string, newDateTime: string) => void
}

export default function AppointmentCalendar({ 
  appointments, 
  doctors, 
  onStatusChange 
}: AppointmentCalendarProps) {
  const [selectedDate, setSelectedDate] = useState<Date>(new Date())

  const selectedDateAppointments = appointments.filter(apt => {
    const aptDate = new Date(apt.dateTime)
    return aptDate.toDateString() === selectedDate.toDateString()
  })

  const getDoctorName = (doctorId: string) => {
    const doctor = doctors.find(d => d.id === doctorId)
    return doctor ? `Dr. ${doctor.name}` : 'Unknown Doctor'
  }

  const statusConfig = {
    booked: { label: 'Booked', color: 'bg-blue-500' },
    confirmed: { label: 'Confirmed', color: 'bg-green-500' },
    completed: { label: 'Completed', color: 'bg-gray-500' },
    cancelled: { label: 'Cancelled', color: 'bg-red-500' },
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <CalendarDays className="h-5 w-5" />
            Calendar
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Calendar
            mode="single"
            selected={selectedDate}
            onSelect={(date) => date && setSelectedDate(date)}
            className="rounded-md border"
          />
        </CardContent>
      </Card>

      <Card className="lg:col-span-2">
        <CardHeader>
          <CardTitle>
            Appointments for {selectedDate.toDateString()}
          </CardTitle>
        </CardHeader>
        <CardContent>
          {selectedDateAppointments.length === 0 ? (
            <div className="text-center py-8 text-gray-500">
              No appointments scheduled for this date
            </div>
          ) : (
            <div className="space-y-3">
              {selectedDateAppointments
                .sort((a, b) => new Date(a.dateTime).getTime() - new Date(b.dateTime).getTime())
                .map((appointment) => (
                  <div 
                    key={appointment.id}
                    className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <h4 className="font-medium">{appointment.patient.name}</h4>
                        <Badge className={statusConfig[appointment.status].color}>
                          {statusConfig[appointment.status].label}
                        </Badge>
                      </div>
                      <p className="text-sm text-gray-600">
                        {new Date(appointment.dateTime).toLocaleTimeString()} • 
                        {getDoctorName(appointment.doctorId)} • 
                        {appointment.duration} min
                      </p>
                      <p className="text-sm text-gray-600">
                        {appointment.patient.age} years • {appointment.patient.phone}
                      </p>
                      {appointment.notes && (
                        <p className="text-sm text-gray-700 mt-1">
                          <strong>Notes:</strong> {appointment.notes}
                        </p>
                      )}
                    </div>
                    <div className="flex gap-2">
                      {appointment.status === 'booked' && (
                        <>
                          <Button 
                            size="sm" 
                            variant="outline"
                            onClick={() => onStatusChange(appointment.id, 'confirmed')}
                          >
                            Confirm
                          </Button>
                          <Button 
                            size="sm" 
                            variant="outline"
                            onClick={() => onStatusChange(appointment.id, 'cancelled')}
                          >
                            Cancel
                          </Button>
                        </>
                      )}
                      {appointment.status === 'confirmed' && (
                        <Button 
                          size="sm" 
                          onClick={() => onStatusChange(appointment.id, 'completed')}
                        >
                          Complete
                        </Button>
                      )}
                    </div>
                  </div>
                ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}