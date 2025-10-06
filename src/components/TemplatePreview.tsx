'use client'

import { useState, useEffect } from 'react'
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { X, Download, Eye, Star, Heart, User, Phone } from 'lucide-react'
import { Template } from '@/lib/templates'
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
      placeOfBirth: formData.placeOfBirth || 'Place of Birth',
      height: formData.height || 'Height',
      education: formData.education || 'Education',
      occupation: formData.occupation || 'Occupation',
      complexion: formData.complexion || 'Complexion',
      rashi: formData.rashi || 'Rashi',
      fatherName: formData.fatherName || 'Father\'s Name',
      fatherOccupation: formData.fatherOccupation || 'Father\'s Occupation',
      motherName: formData.motherName || 'Mother\'s Name',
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
        
        {/* User Data Overlay - Positioned based on template design */}
        <div className="absolute inset-0">
          {/* Name - Positioned based on template design */}
          <div className="absolute top-20 left-1/2 transform -translate-x-1/2">
            <div className="text-2xl font-bold text-gray-800 text-center">
              {userData.name}
            </div>
          </div>
          
          {/* Personal Details - Positioned based on template */}
          <div className="absolute top-32 left-8 right-8">
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="font-medium text-gray-700">Name :</span>
                <span className="text-gray-800">{userData.name}</span>
              </div>
              <div className="flex justify-between">
                <span className="font-medium text-gray-700">Date Of Birth :</span>
                <span className="text-gray-800">{userData.dateOfBirth}</span>
              </div>
              <div className="flex justify-between">
                <span className="font-medium text-gray-700">Place Of Birth :</span>
                <span className="text-gray-800">{userData.placeOfBirth}</span>
              </div>
              <div className="flex justify-between">
                <span className="font-medium text-gray-700">Height :</span>
                <span className="text-gray-800">{userData.height}</span>
              </div>
              <div className="flex justify-between">
                <span className="font-medium text-gray-700">Education :</span>
                <span className="text-gray-800">{userData.education}</span>
              </div>
              <div className="flex justify-between">
                <span className="font-medium text-gray-700">Occupation :</span>
                <span className="text-gray-800">{userData.occupation}</span>
              </div>
              <div className="flex justify-between">
                <span className="font-medium text-gray-700">Complexion :</span>
                <span className="text-gray-800">{userData.complexion}</span>
              </div>
              <div className="flex justify-between">
                <span className="font-medium text-gray-700">Rashi :</span>
                <span className="text-gray-800">{userData.rashi}</span>
              </div>
            </div>
          </div>
          
          {/* Family Details - Positioned based on template */}
          <div className="absolute top-48 left-8 right-8">
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="font-medium text-gray-700">Father's Name :</span>
                <span className="text-gray-800">{userData.fatherName}</span>
              </div>
              <div className="flex justify-between">
                <span className="font-medium text-gray-700">Father's Occupation :</span>
                <span className="text-gray-800">{userData.fatherOccupation}</span>
              </div>
              <div className="flex justify-between">
                <span className="font-medium text-gray-700">Mother's Name :</span>
                <span className="text-gray-800">{userData.motherName}</span>
              </div>
            </div>
          </div>
          
          {/* Contact Details - Positioned based on template */}
          <div className="absolute top-60 left-8 right-8">
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="font-medium text-gray-700">Contact Number :</span>
                <span className="text-gray-800">{userData.contactNumber}</span>
              </div>
              <div className="flex justify-between">
                <span className="font-medium text-gray-700">Email :</span>
                <span className="text-gray-800">{userData.email}</span>
              </div>
              <div className="flex justify-between">
                <span className="font-medium text-gray-700">Address :</span>
                <span className="text-gray-800">{userData.address}</span>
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
