'use client'

import { useState } from 'react'
import { Plus } from 'lucide-react'
import { Button } from '@/components/ui/button'
import AppointmentCalendar from '@/components/appointments/AppointmentCalendar'
import AppointmentList from '@/components/appointments/AppointmentList'
import PatientForm from '@/components/patients/PatientForm'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { mockAppointments, mockDoctors } from '@/lib/mockData'
import type { Appointment, Patient } from '@/lib/types'

export default function AppointmentsPage() {
  const [appointments, setAppointments] = useState<Appointment[]>(mockAppointments)
  const [isFormOpen, setIsFormOpen] = useState(false)

  const handleBookAppointment = (patientData: Omit<Patient, 'id'>) => {
    // In a real app, this would involve selecting a time slot
    const newAppointment: Appointment = {
      id: Date.now().toString(),
      patient: {
        ...patientData,
        id: Date.now().toString(),
      },
      doctorId: patientData.preferredDoctor || mockDoctors[0].id,
      dateTime: new Date(Date.now() + 86400000).toISOString(), // Tomorrow
      duration: 30,
      status: 'booked',
      type: 'consultation',
      notes: '',
      createdAt: new Date().toISOString(),
    }
    
    setAppointments(prev => [...prev, newAppointment])
    setIsFormOpen(false)
  }

  const handleStatusChange = (appointmentId: string, status: Appointment['status']) => {
    setAppointments(prev => prev.map(appointment => 
      appointment.id === appointmentId ? { ...appointment, status } : appointment
    ))
  }

  const handleReschedule = (appointmentId: string, newDateTime: string) => {
    setAppointments(prev => prev.map(appointment => 
      appointment.id === appointmentId ? { ...appointment, dateTime: newDateTime } : appointment
    ))
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Appointment Management</h1>
          <p className="text-gray-600">Schedule and manage patient appointments</p>
        </div>
        <Button 
          onClick={() => setIsFormOpen(true)}
          className="flex items-center gap-2"
        >
          <Plus className="h-4 w-4" />
          Book Appointment
        </Button>
      </div>

      <Tabs defaultValue="calendar" className="w-full">
        <TabsList>
          <TabsTrigger value="calendar">Calendar View</TabsTrigger>
          <TabsTrigger value="list">List View</TabsTrigger>
        </TabsList>
        <TabsContent value="calendar" className="space-y-4">
          <AppointmentCalendar 
            appointments={appointments}
            doctors={mockDoctors}
            onStatusChange={handleStatusChange}
            onReschedule={handleReschedule}
          />
        </TabsContent>
        <TabsContent value="list" className="space-y-4">
          <AppointmentList 
            appointments={appointments}
            doctors={mockDoctors}
            onStatusChange={handleStatusChange}
            onReschedule={handleReschedule}
          />
        </TabsContent>
      </Tabs>

      {isFormOpen && (
        <PatientForm
          doctors={mockDoctors}
          onSubmit={handleBookAppointment}
          onClose={() => setIsFormOpen(false)}
          isWalkIn={false}
        />
      )}
    </div>
  )
}