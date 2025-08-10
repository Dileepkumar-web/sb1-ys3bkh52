'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Textarea } from '@/components/ui/textarea'
import { Checkbox } from '@/components/ui/checkbox'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import type { Doctor, Patient } from '@/lib/types'

interface PatientFormProps {
  doctors: Doctor[]
  onSubmit: (patient: Omit<Patient, 'id'>) => void
  onClose: () => void
  isWalkIn: boolean
}

export default function PatientForm({ doctors, onSubmit, onClose, isWalkIn }: PatientFormProps) {
  const [formData, setFormData] = useState({
    name: '',
    age: '',
    gender: '',
    phone: '',
    email: '',
    address: '',
    complaint: '',
    preferredDoctor: '',
    isUrgent: false,
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!formData.name || !formData.age || !formData.gender || !formData.phone) {
      alert('Please fill in all required fields')
      return
    }

    const patientData = {
      ...formData,
      age: parseInt(formData.age),
      preferredDoctor: formData.preferredDoctor || null,
    }

    onSubmit(patientData)
  }

  return (
    <Dialog open onOpenChange={onClose}>
      <DialogContent className="max-w-md max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>
            {isWalkIn ? 'Add Walk-in Patient' : 'Book Appointment'}
          </DialogTitle>
        </DialogHeader>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="name">Full Name *</Label>
            <Input
              id="name"
              value={formData.name}
              onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
              placeholder="Patient full name"
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div className="space-y-2">
              <Label htmlFor="age">Age *</Label>
              <Input
                id="age"
                type="number"
                value={formData.age}
                onChange={(e) => setFormData(prev => ({ ...prev, age: e.target.value }))}
                placeholder="Age"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="gender">Gender *</Label>
              <Select
                value={formData.gender}
                onValueChange={(value) => setFormData(prev => ({ ...prev, gender: value }))}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Male">Male</SelectItem>
                  <SelectItem value="Female">Female</SelectItem>
                  <SelectItem value="Other">Other</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="phone">Phone Number *</Label>
            <Input
              id="phone"
              value={formData.phone}
              onChange={(e) => setFormData(prev => ({ ...prev, phone: e.target.value }))}
              placeholder="Phone number"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              type="email"
              value={formData.email}
              onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
              placeholder="Email address"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="address">Address</Label>
            <Input
              id="address"
              value={formData.address}
              onChange={(e) => setFormData(prev => ({ ...prev, address: e.target.value }))}
              placeholder="Address"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="complaint">Chief Complaint</Label>
            <Textarea
              id="complaint"
              value={formData.complaint}
              onChange={(e) => setFormData(prev => ({ ...prev, complaint: e.target.value }))}
              placeholder="Patient's main concern or symptoms"
              rows={3}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="preferredDoctor">Preferred Doctor</Label>
            <Select
              value={formData.preferredDoctor}
              onValueChange={(value) => setFormData(prev => ({ ...prev, preferredDoctor: value }))}
            >
              <SelectTrigger>
                <SelectValue placeholder="Any available doctor" />
              </SelectTrigger>
              <SelectContent>
                {doctors
                  .filter(doc => doc.status === 'available')
                  .map((doctor) => (
                    <SelectItem key={doctor.id} value={doctor.id}>
                      Dr. {doctor.name} - {doctor.specialization}
                    </SelectItem>
                  ))}
              </SelectContent>
            </Select>
          </div>

          {isWalkIn && (
            <div className="flex items-center space-x-2">
              <Checkbox
                id="urgent"
                checked={formData.isUrgent}
                onCheckedChange={(checked) => 
                  setFormData(prev => ({ ...prev, isUrgent: checked as boolean }))
                }
              />
              <Label htmlFor="urgent" className="text-sm">
                Mark as urgent case (priority in queue)
              </Label>
            </div>
          )}

          <div className="flex gap-2 pt-4">
            <Button type="submit" className="flex-1">
              {isWalkIn ? 'Add to Queue' : 'Book Appointment'}
            </Button>
            <Button type="button" variant="outline" onClick={onClose}>
              Cancel
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}