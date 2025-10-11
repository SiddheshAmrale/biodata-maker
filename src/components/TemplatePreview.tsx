'use client'

import { useState, useEffect } from 'react'
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { X, Download, Eye, Star, Heart, User, Phone } from 'lucide-react'
import type { Template } from '@/lib/types'
import { useBiodataStore } from '@/lib/store'

interface TemplatePreviewProps {
  template: Template
  isOpen: boolean
  onClose: () => void
  onSelect: (template: Template) => void
}

export default function TemplatePreview({ template, isOpen, onClose, onSelect }: TemplatePreviewProps) {
  const { formData } = useBiodataStore()
  const [imageLoaded, setImageLoaded] = useState(false)

  useEffect(() => {
    if (isOpen) {
      setImageLoaded(false)
    }
  }, [isOpen])

  if (!isOpen) return null

  const renderTemplateContent = () => {
    const userData = {
      name: formData.name || 'Your Name',
      dateOfBirth: formData.dateOfBirth || 'DD/MM/YYYY',
      timeOfBirth: formData.timeOfBirth || 'Time of Birth',
      placeOfBirth: formData.placeOfBirth || 'Place of Birth',
      height: formData.height || 'Height',
      education: formData.education || 'Education',
      occupation: formData.occupation || 'Occupation',
      complexion: formData.complexion || 'Complexion',
      rashi: formData.rashi || 'Rashi',
      nakshatra: formData.nakshatra || 'Nakshatra',
      gotra: formData.gotra || 'Gotra',
      religion: formData.religion || 'Religion',
      caste: formData.caste || 'Caste',
      maritalStatus: formData.maritalStatus || 'Marital Status',
      hobbies: formData.hobbies || 'Hobbies',
      languages: formData.languages || 'Languages',
      fatherName: formData.fatherName || 'Father\'s Name',
      fatherOccupation: formData.fatherOccupation || 'Father\'s Occupation',
      motherName: formData.motherName || 'Mother\'s Name',
      motherOccupation: formData.motherOccupation || 'Mother\'s Occupation',
      siblings: formData.siblings || 'Siblings',
      familyType: formData.familyType || 'Family Type',
      familyIncome: formData.familyIncome || 'Family Income',
      contactPerson: formData.contactPerson || 'Contact Person',
      contactNumber: formData.contactNumber || 'Contact Number',
      email: formData.email || 'Email Address',
      address: formData.address || 'Address'
    }

    // Use actual template image as background with user data overlaid
    return (
      <div className="relative max-w-2xl mx-auto" style={{ minHeight: '800px' }}>
        {/* Template Background Image */}
        <img 
          src={template.image} 
          alt={template.name}
          className="w-full h-full object-cover rounded-lg"
          style={{ minHeight: '800px' }}
        />
        
        {/* User Data Overlay */}
        <div className="absolute inset-0 p-10">
          {/* Personal Details Section */}
          <div className="mb-6">
            <div className="inline-block bg-red-600 text-white text-xs font-bold py-1.5 px-3 mb-2 rounded">PERSONAL DETAILS</div>
            <div className="space-y-1 text-[11px]">
              <div className="flex justify-between items-center">
                <span className="font-bold text-gray-800 w-40 whitespace-nowrap">Name :</span>
                <span className="text-gray-800 flex-1 ml-3">{userData.name}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="font-bold text-gray-800 w-40 whitespace-nowrap">Date Of Birth :</span>
                <span className="text-gray-800 flex-1 ml-3">{userData.dateOfBirth}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="font-bold text-gray-800 w-40 whitespace-nowrap">Place Of Birth :</span>
                <span className="text-gray-800 flex-1 ml-3">{userData.placeOfBirth}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="font-bold text-gray-800 w-40 whitespace-nowrap">Height :</span>
                <span className="text-gray-800 flex-1 ml-3">{userData.height}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="font-bold text-gray-800 w-40 whitespace-nowrap">Education :</span>
                <span className="text-gray-800 flex-1 ml-3">{userData.education}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="font-bold text-gray-800 w-40 whitespace-nowrap">Occupation :</span>
                <span className="text-gray-800 flex-1 ml-3">{userData.occupation}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="font-bold text-gray-800 w-40 whitespace-nowrap">Complexion :</span>
                <span className="text-gray-800 flex-1 ml-3">{userData.complexion}</span>
              </div>
            </div>
          </div>

          {/* Family Details Section */}
          <div className="mb-6">
            <div className="inline-block bg-red-600 text-white text-xs font-bold py-1.5 px-3 mb-2 rounded">FAMILY DETAILS</div>
            <div className="space-y-1 text-[11px]">
              <div className="flex justify-between items-center">
                <span className="font-bold text-gray-800 w-40 whitespace-nowrap">Time Of Birth :</span>
                <span className="text-gray-800 flex-1 ml-3">{userData.timeOfBirth}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="font-bold text-gray-800 w-40 whitespace-nowrap">Nakshatra :</span>
                <span className="text-gray-800 flex-1 ml-3">{userData.nakshatra}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="font-bold text-gray-800 w-40 whitespace-nowrap">Gotra :</span>
                <span className="text-gray-800 flex-1 ml-3">{userData.gotra}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="font-bold text-gray-800 w-40 whitespace-nowrap">Father's Name :</span>
                <span className="text-gray-800 flex-1 ml-3">{userData.fatherName}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="font-bold text-gray-800 w-40 whitespace-nowrap">Rashi :</span>
                <span className="text-gray-800 flex-1 ml-3">{userData.rashi}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="font-bold text-gray-800 w-40 whitespace-nowrap">Father's Occupation :</span>
                <span className="text-gray-800 flex-1 ml-3">{userData.fatherOccupation}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="font-bold text-gray-800 w-40 whitespace-nowrap">Mother's Occupation :</span>
                <span className="text-gray-800 flex-1 ml-3">{userData.motherOccupation}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="font-bold text-gray-800 w-40 whitespace-nowrap">Siblings :</span>
                <span className="text-gray-800 flex-1 ml-3">{userData.siblings}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="font-bold text-gray-800 w-40 whitespace-nowrap">Family Type :</span>
                <span className="text-gray-800 flex-1 ml-3">{userData.familyType}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="font-bold text-gray-800 w-40 whitespace-nowrap">Family Income :</span>
                <span className="text-gray-800 flex-1 ml-3">{userData.familyIncome}</span>
              </div>
            </div>
          </div>

          {/* Contact Details Section */}
          <div className="mb-6">
            <div className="inline-block bg-red-600 text-white text-xs font-bold py-1.5 px-3 mb-2 rounded">CONTACT DETAILS</div>
            <div className="space-y-1 text-[11px]">
              <div className="flex justify-between items-center">
                <span className="font-bold text-gray-800 w-40 whitespace-nowrap">Mother's Name :</span>
                <span className="text-gray-800 flex-1 ml-3">{userData.motherName}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="font-bold text-gray-800 w-40 whitespace-nowrap">Contact Person :</span>
                <span className="text-gray-800 flex-1 ml-3">{userData.contactPerson}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="font-bold text-gray-800 w-40 whitespace-nowrap">Contact Number :</span>
                <span className="text-gray-800 flex-1 ml-3">{userData.contactNumber}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="font-bold text-gray-800 w-40 whitespace-nowrap">Languages :</span>
                <span className="text-gray-800 flex-1 ml-3">{userData.languages}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="font-bold text-gray-800 w-40 whitespace-nowrap">Email :</span>
                <span className="text-gray-800 flex-1 ml-3">{userData.email}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="font-bold text-gray-800 w-40 whitespace-nowrap">Address :</span>
                <span className="text-gray-800 flex-1 ml-3">{userData.address}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="font-bold text-gray-800 w-40 whitespace-nowrap">Hobbies :</span>
                <span className="text-gray-800 flex-1 ml-3">{userData.hobbies}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    )

  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-hidden">
        {/* Header */}
        <div className="flex justify-between items-center p-6 border-b">
          <div>
            <h2 className="text-xl font-semibold">{template.name}</h2>
            <p className="text-gray-600">{template.description}</p>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-right">
              <div className="text-lg font-bold text-green-600">
                {template.isPremium ? `₹${template.price}` : 'Free'}
              </div>
              <div className="text-xs text-gray-500">
                {template.isPremium ? 'Premium' : 'Free'}
              </div>
            </div>
            <Button variant="outline" size="sm" onClick={onClose}>
              <X className="w-4 h-4" />
            </Button>
          </div>
        </div>

        {/* Preview Content */}
        <div className="p-6 overflow-y-auto max-h-[calc(90vh-120px)]">
          <div className="mb-4">
            <Badge variant="outline" className="mb-2">Preview</Badge>
            <p className="text-sm text-gray-600">
              This is a preview of your biodata. Some details are hidden in this preview. 
              Download the biodata for the full version without watermarks.
            </p>
          </div>
          
          <div className="border rounded-lg overflow-hidden">
            {renderTemplateContent()}
          </div>
        </div>

        {/* Actions */}
        <div className="flex justify-between items-center p-6 border-t bg-gray-50">
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
            <span>4.6 rating • Popular choice</span>
          </div>
          <div className="flex gap-3">
            <Button variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button onClick={() => onSelect(template)}>
              <Download className="w-4 h-4 mr-2" />
              Select This Template
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
