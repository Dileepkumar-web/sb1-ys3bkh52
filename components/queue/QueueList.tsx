'use client'

import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { Clock, MoreVertical, User, AlertTriangle } from 'lucide-react'
import type { QueueEntry, Doctor } from '@/lib/types'

interface QueueListProps {
  queue: QueueEntry[]
  doctors: Doctor[]
  onStatusChange: (entryId: string, status: QueueEntry['status']) => void
  onRemoveFromQueue: (entryId: string) => void
}

const statusConfig = {
  waiting: { label: 'Waiting', color: 'bg-blue-500', textColor: 'text-blue-700', bgColor: 'bg-blue-50' },
  'with-doctor': { label: 'With Doctor', color: 'bg-green-500', textColor: 'text-green-700', bgColor: 'bg-green-50' },
  completed: { label: 'Completed', color: 'bg-gray-500', textColor: 'text-gray-700', bgColor: 'bg-gray-50' },
}

export default function QueueList({ queue, doctors, onStatusChange, onRemoveFromQueue }: QueueListProps) {
  const getDoctorName = (doctorId: string | null) => {
    if (!doctorId) return 'Any Available'
    const doctor = doctors.find(d => d.id === doctorId)
    return doctor ? `Dr. ${doctor.name}` : 'Unknown Doctor'
  }

  const handleStatusChange = (entryId: string, status: QueueEntry['status']) => {
    onStatusChange(entryId, status)
  }

  const handleRemove = (entryId: string) => {
    onRemoveFromQueue(entryId)
  }

  const sortedQueue = [...queue].sort((a, b) => {
    if (a.priority === 'urgent' && b.priority !== 'urgent') return -1
    if (b.priority === 'urgent' && a.priority !== 'urgent') return 1
    return a.queueNumber - b.queueNumber
  })

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold">Current Queue ({queue.length} patients)</h2>
        <div className="flex gap-2">
          <Badge variant="outline">
            Waiting: {queue.filter(q => q.status === 'waiting').length}
          </Badge>
          <Badge variant="outline">
            With Doctor: {queue.filter(q => q.status === 'with-doctor').length}
          </Badge>
        </div>
      </div>

      {sortedQueue.length === 0 ? (
        <Card>
          <CardContent className="flex items-center justify-center py-12">
            <div className="text-center">
              <Clock className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-500">No patients in queue</p>
            </div>
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-3">
          {sortedQueue.map((entry) => {
            const status = statusConfig[entry.status]
            return (
              <Card 
                key={entry.id} 
                className={`${status.bgColor} ${entry.priority === 'urgent' ? 'border-red-300 border-2' : ''} hover:shadow-md transition-shadow`}
              >
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="flex items-center gap-2">
                        <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center font-semibold">
                          {entry.queueNumber}
                        </div>
                        {entry.priority === 'urgent' && (
                          <AlertTriangle className="h-5 w-5 text-red-500" />
                        )}
                      </div>
                      
                      <div>
                        <div className="flex items-center gap-2">
                          <h3 className="font-semibold text-gray-900">{entry.patient.name}</h3>
                          <Badge className={status.color}>
                            {status.label}
                          </Badge>
                        </div>
                        <p className="text-sm text-gray-600">
                          {entry.patient.age} years • {entry.patient.gender} • {entry.patient.phone}
                        </p>
                        <p className="text-xs text-gray-500">
                          Preferred: {getDoctorName(entry.doctorId)} • 
                          Added: {new Date(entry.createdAt).toLocaleTimeString()}
                        </p>
                        {entry.patient.complaint && (
                          <p className="text-sm text-gray-700 mt-1">
                            <strong>Complaint:</strong> {entry.patient.complaint}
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
                              onClick={() => handleStatusChange(entry.id, key as QueueEntry['status'])}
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
                          <DropdownMenuItem
                            onClick={() => handleRemove(entry.id)}
                            className="text-red-600"
                          >
                            Remove from Queue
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