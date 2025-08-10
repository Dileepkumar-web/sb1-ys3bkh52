'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Users, Clock, Calendar, Activity } from 'lucide-react'
import type { Doctor, QueueEntry, Appointment } from '@/lib/types'

interface StatsCardsProps {
  doctors: Doctor[]
  queue: QueueEntry[]
  appointments: Appointment[]
}

export default function StatsCards({ doctors, queue, appointments }: StatsCardsProps) {
  const availableDoctors = doctors.filter(d => d.status === 'available').length
  const waitingPatients = queue.filter(q => q.status === 'waiting').length
  
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  const todayAppointments = appointments.filter(apt => {
    const aptDate = new Date(apt.dateTime)
    aptDate.setHours(0, 0, 0, 0)
    return aptDate.getTime() === today.getTime()
  }).length

  const stats = [
    {
      title: 'Available Doctors',
      value: availableDoctors,
      total: doctors.length,
      icon: Users,
      color: 'text-green-600',
      bgColor: 'bg-green-50',
    },
    {
      title: 'Patients Waiting',
      value: waitingPatients,
      total: queue.length,
      icon: Clock,
      color: 'text-yellow-600',
      bgColor: 'bg-yellow-50',
    },
    {
      title: "Today's Appointments",
      value: todayAppointments,
      total: appointments.length,
      icon: Calendar,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50',
    },
    {
      title: 'Total Queue',
      value: queue.length,
      total: null,
      icon: Activity,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50',
    },
  ]

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map((stat) => (
        <Card key={stat.title}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
            <div className={`p-2 rounded-lg ${stat.bgColor}`}>
              <stat.icon className={`h-4 w-4 ${stat.color}`} />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stat.value}</div>
            {stat.total && (
              <p className="text-xs text-muted-foreground">
                of {stat.total} total
              </p>
            )}
          </CardContent>
        </Card>
      ))}
    </div>
  )
}