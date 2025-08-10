'use client'

import { useState } from 'react'
import { Plus } from 'lucide-react'
import { Button } from '@/components/ui/button'
import DoctorCard from '@/components/doctors/DoctorCard'
import DoctorForm from '@/components/doctors/DoctorForm'
import DoctorFilters from '@/components/doctors/DoctorFilters'
import { mockDoctors } from '@/lib/mockData'
import type { Doctor } from '@/lib/types'

export default function DoctorsPage() {
  const [doctors, setDoctors] = useState<Doctor[]>(mockDoctors)
  const [filteredDoctors, setFilteredDoctors] = useState<Doctor[]>(mockDoctors)
  const [isFormOpen, setIsFormOpen] = useState(false)
  const [editingDoctor, setEditingDoctor] = useState<Doctor | null>(null)

  const handleAddDoctor = (doctorData: Omit<Doctor, 'id'>) => {
    const newDoctor: Doctor = {
      ...doctorData,
      id: Date.now().toString(),
    }
    const updatedDoctors = [...doctors, newDoctor]
    setDoctors(updatedDoctors)
    setFilteredDoctors(updatedDoctors)
    setIsFormOpen(false)
  }

  const handleEditDoctor = (doctor: Doctor) => {
    setEditingDoctor(doctor)
    setIsFormOpen(true)
  }

  const handleUpdateDoctor = (doctorData: Omit<Doctor, 'id'>) => {
    if (!editingDoctor) return
    
    const updatedDoctors = doctors.map(d => 
      d.id === editingDoctor.id ? { ...doctorData, id: editingDoctor.id } : d
    )
    setDoctors(updatedDoctors)
    setFilteredDoctors(updatedDoctors)
    setIsFormOpen(false)
    setEditingDoctor(null)
  }

  const handleDeleteDoctor = (doctorId: string) => {
    const updatedDoctors = doctors.filter(d => d.id !== doctorId)
    setDoctors(updatedDoctors)
    setFilteredDoctors(updatedDoctors)
  }

  const handleStatusChange = (doctorId: string, status: Doctor['status']) => {
    const updatedDoctors = doctors.map(d => 
      d.id === doctorId ? { ...d, status } : d
    )
    setDoctors(updatedDoctors)
    setFilteredDoctors(updatedDoctors)
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Doctor Management</h1>
          <p className="text-gray-600">Manage doctor profiles and availability</p>
        </div>
        <Button 
          onClick={() => {
            setEditingDoctor(null)
            setIsFormOpen(true)
          }}
          className="flex items-center gap-2"
        >
          <Plus className="h-4 w-4" />
          Add Doctor
        </Button>
      </div>

      <DoctorFilters 
        doctors={doctors} 
        onFilter={setFilteredDoctors} 
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {filteredDoctors.map((doctor) => (
          <DoctorCard 
            key={doctor.id} 
            doctor={doctor}
            onEdit={handleEditDoctor}
            onDelete={handleDeleteDoctor}
            onStatusChange={handleStatusChange}
            showActions={true}
          />
        ))}
      </div>

      {isFormOpen && (
        <DoctorForm
          doctor={editingDoctor}
          onSubmit={editingDoctor ? handleUpdateDoctor : handleAddDoctor}
          onClose={() => {
            setIsFormOpen(false)
            setEditingDoctor(null)
          }}
        />
      )}
    </div>
  )
}