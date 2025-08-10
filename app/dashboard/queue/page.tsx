'use client'

import { useState } from 'react'
import { Plus } from 'lucide-react'
import { Button } from '@/components/ui/button'
import QueueList from '@/components/queue/QueueList'
import PatientForm from '@/components/patients/PatientForm'
import { mockQueue, mockDoctors } from '@/lib/mockData'
import type { QueueEntry, Patient } from '@/lib/types'

export default function QueuePage() {
  const [queue, setQueue] = useState<QueueEntry[]>(mockQueue)
  const [isFormOpen, setIsFormOpen] = useState(false)

  const handleAddPatient = (patientData: Omit<Patient, 'id'>) => {
    const newQueueEntry: QueueEntry = {
      id: Date.now().toString(),
      queueNumber: queue.length + 1,
      patient: {
        ...patientData,
        id: Date.now().toString(),
      },
      status: 'waiting',
      priority: patientData.isUrgent ? 'urgent' : 'normal',
      createdAt: new Date().toISOString(),
      doctorId: patientData.preferredDoctor || null,
    }
    
    setQueue(prev => [...prev, newQueueEntry])
    setIsFormOpen(false)
  }

  const handleStatusChange = (entryId: string, status: QueueEntry['status']) => {
    setQueue(prev => prev.map(entry => 
      entry.id === entryId ? { ...entry, status } : entry
    ))
  }

  const handleRemoveFromQueue = (entryId: string) => {
    setQueue(prev => prev.filter(entry => entry.id !== entryId))
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Queue Management</h1>
          <p className="text-gray-600">Manage walk-in patients and queue status</p>
        </div>
        <Button 
          onClick={() => setIsFormOpen(true)}
          className="flex items-center gap-2"
        >
          <Plus className="h-4 w-4" />
          Add Patient
        </Button>
      </div>

      <QueueList 
        queue={queue}
        doctors={mockDoctors}
        onStatusChange={handleStatusChange}
        onRemoveFromQueue={handleRemoveFromQueue}
      />

      {isFormOpen && (
        <PatientForm
          doctors={mockDoctors}
          onSubmit={handleAddPatient}
          onClose={() => setIsFormOpen(false)}
          isWalkIn={true}
        />
      )}
    </div>
  )
}