'use client'

import { useEffect, useState } from 'react'
import DoctorCard from '@/components/doctors/DoctorCard'
import QueueOverview from '@/components/queue/QueueOverview'
import AppointmentOverview from '@/components/appointments/AppointmentOverview'
import StatsCards from '@/components/dashboard/StatsCards'
import { mockDoctors, mockQueue, mockAppointments } from '@/lib/mockData'

export default function Dashboard() {
  const [doctors, setDoctors] = useState(mockDoctors)
  const [queue, setQueue] = useState(mockQueue)
  const [appointments, setAppointments] = useState(mockAppointments)

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-600">Welcome to the clinic front desk system</p>
      </div>

      <StatsCards 
        doctors={doctors}
        queue={queue}
        appointments={appointments}
      />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <QueueOverview queue={queue} setQueue={setQueue} />
        <AppointmentOverview appointments={appointments} />
      </div>

      <div>
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Doctor Status</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {doctors.map((doctor) => (
            <DoctorCard key={doctor.id} doctor={doctor} />
          ))}
        </div>
      </div>
    </div>
  )
}