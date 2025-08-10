'use client'

import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { Edit, MoreVertical, Trash, User } from 'lucide-react'
import type { Doctor } from '@/lib/types'

interface DoctorCardProps {
  doctor: Doctor
  onEdit?: (doctor: Doctor) => void
  onDelete?: (doctorId: string) => void
  onStatusChange?: (doctorId: string, status: Doctor['status']) => void
  showActions?: boolean
}

const statusConfig = {
  available: { label: 'Available', color: 'bg-green-500', textColor: 'text-green-700', bgColor: 'bg-green-50' },
  busy: { label: 'In Treatment', color: 'bg-yellow-500', textColor: 'text-yellow-700', bgColor: 'bg-yellow-50' },
  break: { label: 'On Break', color: 'bg-gray-500', textColor: 'text-gray-700', bgColor: 'bg-gray-50' },
  emergency: { label: 'Emergency', color: 'bg-red-500', textColor: 'text-red-700', bgColor: 'bg-red-50' },
}

export default function DoctorCard({ doctor, onEdit, onDelete, onStatusChange, showActions = false }: DoctorCardProps) {
  const status = statusConfig[doctor.status]

  const handleStatusChange = (newStatus: Doctor['status']) => {
    if (onStatusChange) {
      onStatusChange(doctor.id, newStatus)
    }
  }

  const handleDelete = () => {
    if (onDelete && window.confirm('Are you sure you want to delete this doctor?')) {
      onDelete(doctor.id)
    }
  }

  return (
    <Card className={`${status.bgColor} border-l-4 border-l-${status.color.replace('bg-', '')} hover:shadow-md transition-shadow`}>
      <CardHeader className="pb-2">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
              <User className="h-5 w-5 text-blue-600" />
            </div>
            <div>
              <h3 className="font-semibold text-gray-900">{doctor.name}</h3>
              <p className="text-sm text-gray-600">{doctor.specialization}</p>
            </div>
          </div>
          {showActions && (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="h-8 w-8">
                  <MoreVertical className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem onClick={() => onEdit?.(doctor)}>
                  <Edit className="h-4 w-4 mr-2" />
                  Edit
                </DropdownMenuItem>
                <DropdownMenuItem onClick={handleDelete} className="text-red-600">
                  <Trash className="h-4 w-4 mr-2" />
                  Delete
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          )}
        </div>
      </CardHeader>
      <CardContent className="space-y-2">
        <div className="flex items-center justify-between">
          <Badge className={`${status.color} text-white`}>
            {status.label}
          </Badge>
          {onStatusChange && (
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
                    onClick={() => handleStatusChange(key as Doctor['status'])}
                  >
                    <div className={`w-2 h-2 rounded-full ${config.color} mr-2`} />
                    {config.label}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
          )}
        </div>
        <div className="text-sm text-gray-600">
          <p>{doctor.gender} • {doctor.location}</p>
          {doctor.availability && (
            <p className="text-xs mt-1">{doctor.availability}</p>
          )}
        </div>
      </CardContent>
    </Card>
  )
}