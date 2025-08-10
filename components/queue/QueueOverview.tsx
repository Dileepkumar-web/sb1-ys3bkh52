'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Clock, AlertTriangle } from 'lucide-react'
import type { QueueEntry } from '@/lib/types'

interface QueueOverviewProps {
  queue: QueueEntry[]
  setQueue: (queue: QueueEntry[]) => void
}

export default function QueueOverview({ queue }: QueueOverviewProps) {
  const waitingCount = queue.filter(q => q.status === 'waiting').length
  const urgentCount = queue.filter(q => q.priority === 'urgent').length
  
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Clock className="h-5 w-5" />
          Queue Overview
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div className="text-center p-3 bg-blue-50 rounded-lg">
            <div className="text-2xl font-bold text-blue-600">{queue.length}</div>
            <div className="text-sm text-blue-600">Total Patients</div>
          </div>
          <div className="text-center p-3 bg-yellow-50 rounded-lg">
            <div className="text-2xl font-bold text-yellow-600">{waitingCount}</div>
            <div className="text-sm text-yellow-600">Waiting</div>
          </div>
        </div>
        
        {urgentCount > 0 && (
          <div className="flex items-center gap-2 p-2 bg-red-50 rounded-lg">
            <AlertTriangle className="h-4 w-4 text-red-500" />
            <span className="text-sm text-red-700">
              {urgentCount} urgent case{urgentCount > 1 ? 's' : ''} in queue
            </span>
          </div>
        )}

        <div className="space-y-2">
          <h4 className="font-medium text-sm">Recent Additions:</h4>
          {queue.slice(-3).map((entry) => (
            <div key={entry.id} className="flex items-center justify-between text-sm">
              <span>{entry.patient.name}</span>
              <Badge variant="outline">#{entry.queueNumber}</Badge>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}