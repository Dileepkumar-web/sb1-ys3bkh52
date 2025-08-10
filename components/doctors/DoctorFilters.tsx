'use client'

import { useState, useEffect } from 'react'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Badge } from '@/components/ui/badge'
import { Search, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import type { Doctor } from '@/lib/types'

interface DoctorFiltersProps {
  doctors: Doctor[]
  onFilter: (filteredDoctors: Doctor[]) => void
}

export default function DoctorFilters({ doctors, onFilter }: DoctorFiltersProps) {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedSpecialization, setSelectedSpecialization] = useState('')
  const [selectedStatus, setSelectedStatus] = useState('')
  const [selectedLocation, setSelectedLocation] = useState('')

  const specializations = Array.from(new Set(doctors.map(d => d.specialization)))
  const statuses = Array.from(new Set(doctors.map(d => d.status)))
  const locations = Array.from(new Set(doctors.map(d => d.location)))

  useEffect(() => {
    let filtered = doctors

    if (searchTerm) {
      filtered = filtered.filter(doctor =>
        doctor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        doctor.specialization.toLowerCase().includes(searchTerm.toLowerCase())
      )
    }

    if (selectedSpecialization) {
      filtered = filtered.filter(doctor => doctor.specialization === selectedSpecialization)
    }

    if (selectedStatus) {
      filtered = filtered.filter(doctor => doctor.status === selectedStatus)
    }

    if (selectedLocation) {
      filtered = filtered.filter(doctor => doctor.location === selectedLocation)
    }

    onFilter(filtered)
  }, [searchTerm, selectedSpecialization, selectedStatus, selectedLocation, doctors, onFilter])

  const clearFilters = () => {
    setSearchTerm('')
    setSelectedSpecialization('')
    setSelectedStatus('')
    setSelectedLocation('')
  }

  const hasActiveFilters = searchTerm || selectedSpecialization || selectedStatus || selectedLocation

  return (
    <div className="bg-white p-4 rounded-lg border space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="font-medium text-gray-900">Filter Doctors</h3>
        {hasActiveFilters && (
          <Button variant="ghost" size="sm" onClick={clearFilters}>
            <X className="h-4 w-4 mr-1" />
            Clear Filters
          </Button>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
          <Input
            placeholder="Search doctors..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>

        <Select value={selectedSpecialization} onValueChange={setSelectedSpecialization}>
          <SelectTrigger>
            <SelectValue placeholder="Specialization" />
          </SelectTrigger>
          <SelectContent>
            {specializations.map(spec => (
              <SelectItem key={spec} value={spec}>{spec}</SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Select value={selectedStatus} onValueChange={setSelectedStatus}>
          <SelectTrigger>
            <SelectValue placeholder="Status" />
          </SelectTrigger>
          <SelectContent>
            {statuses.map(status => (
              <SelectItem key={status} value={status}>
                {status.charAt(0).toUpperCase() + status.slice(1)}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Select value={selectedLocation} onValueChange={setSelectedLocation}>
          <SelectTrigger>
            <SelectValue placeholder="Location" />
          </SelectTrigger>
          <SelectContent>
            {locations.map(location => (
              <SelectItem key={location} value={location}>{location}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {hasActiveFilters && (
        <div className="flex flex-wrap gap-2">
          {searchTerm && (
            <Badge variant="secondary">
              Search: {searchTerm}
              <X 
                className="h-3 w-3 ml-1 cursor-pointer" 
                onClick={() => setSearchTerm('')}
              />
            </Badge>
          )}
          {selectedSpecialization && (
            <Badge variant="secondary">
              {selectedSpecialization}
              <X 
                className="h-3 w-3 ml-1 cursor-pointer" 
                onClick={() => setSelectedSpecialization('')}
              />
            </Badge>
          )}
          {selectedStatus && (
            <Badge variant="secondary">
              {selectedStatus.charAt(0).toUpperCase() + selectedStatus.slice(1)}
              <X 
                className="h-3 w-3 ml-1 cursor-pointer" 
                onClick={() => setSelectedStatus('')}
              />
            </Badge>
          )}
          {selectedLocation && (
            <Badge variant="secondary">
              {selectedLocation}
              <X 
                className="h-3 w-3 ml-1 cursor-pointer" 
                onClick={() => setSelectedLocation('')}
              />
            </Badge>
          )}
        </div>
      )}
    </div>
  )
}