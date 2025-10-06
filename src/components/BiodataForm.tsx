'use client'

import { useState } from 'react'
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Plus, Trash2 } from 'lucide-react'
import { useBiodataStore } from '@/lib/store'
import { BiodataForm, CustomField } from '@/lib/types'
import { validateForm } from '@/lib/validation'

interface BiodataFormProps {
  onSubmit: (data: BiodataForm) => void
  isLoading?: boolean
}

export default function BiodataFormComponent({ onSubmit, isLoading = false }: BiodataFormProps) {
  const { formData, updateFormField, setFormData } = useBiodataStore()
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [customFields, setCustomFields] = useState<CustomField[]>(formData.customFields || [])

  const handleInputChange = (field: keyof BiodataForm, value: string) => {
    updateFormField(field, value)
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }))
    }
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    
    const validation = validateForm(formData)
    if (!validation.isValid) {
      setErrors(validation.errors)
      return
    }

    const formDataWithCustomFields = {
      ...formData,
      customFields
    } as BiodataForm

    onSubmit(formDataWithCustomFields)
  }

  const addCustomField = () => {
    const newField: CustomField = {
      id: Date.now().toString(),
      label: '',
      value: '',
      type: 'text'
    }
    setCustomFields([...customFields, newField])
  }

  const removeCustomField = (id: string) => {
    setCustomFields(customFields.filter(field => field.id !== id))
  }

  const updateCustomField = (id: string, updates: Partial<CustomField>) => {
    setCustomFields(customFields.map(field => 
      field.id === id ? { ...field, ...updates } : field
    ))
  }

  const resetForm = () => {
    setFormData({})
    setCustomFields([])
    setErrors({})
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      {/* Personal Details */}
      <Card>
        <CardHeader>
          <CardTitle>Personal Details</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <Label htmlFor="name">Name (Required) *</Label>
              <Input
                id="name"
                placeholder="Enter your full name"
                className={`mt-1 ${errors.name ? 'border-red-500' : ''}`}
                value={formData.name || ''}
                onChange={(e) => handleInputChange('name', e.target.value)}
              />
              {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
            </div>
            
            <div>
              <Label htmlFor="dateOfBirth">Date of Birth (Required) *</Label>
              <Input
                id="dateOfBirth"
                type="date"
                className={`mt-1 ${errors.dateOfBirth ? 'border-red-500' : ''}`}
                value={formData.dateOfBirth || ''}
                onChange={(e) => handleInputChange('dateOfBirth', e.target.value)}
              />
              {errors.dateOfBirth && <p className="text-red-500 text-sm mt-1">{errors.dateOfBirth}</p>}
            </div>

            <div>
              <Label htmlFor="placeOfBirth">Place of Birth (Required) *</Label>
              <Input
                id="placeOfBirth"
                placeholder="Enter place of birth"
                className={`mt-1 ${errors.placeOfBirth ? 'border-red-500' : ''}`}
                value={formData.placeOfBirth || ''}
                onChange={(e) => handleInputChange('placeOfBirth', e.target.value)}
              />
              {errors.placeOfBirth && <p className="text-red-500 text-sm mt-1">{errors.placeOfBirth}</p>}
            </div>

            <div>
              <Label htmlFor="timeOfBirth">Time of Birth</Label>
              <Input
                id="timeOfBirth"
                type="time"
                className="mt-1"
                value={formData.timeOfBirth || ''}
                onChange={(e) => handleInputChange('timeOfBirth', e.target.value)}
              />
            </div>

            <div>
              <Label htmlFor="height">Height</Label>
              <Select value={formData.height || ''} onValueChange={(value) => handleInputChange('height', value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Select height" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="below5">Below 5 ft</SelectItem>
                  <SelectItem value="5ft">5 ft</SelectItem>
                  <SelectItem value="5.1ft">5.1 ft</SelectItem>
                  <SelectItem value="5.2ft">5.2 ft</SelectItem>
                  <SelectItem value="5.3ft">5.3 ft</SelectItem>
                  <SelectItem value="5.4ft">5.4 ft</SelectItem>
                  <SelectItem value="5.5ft">5.5 ft</SelectItem>
                  <SelectItem value="5.6ft">5.6 ft</SelectItem>
                  <SelectItem value="5.7ft">5.7 ft</SelectItem>
                  <SelectItem value="5.8ft">5.8 ft</SelectItem>
                  <SelectItem value="5.9ft">5.9 ft</SelectItem>
                  <SelectItem value="5.10ft">5.10 ft</SelectItem>
                  <SelectItem value="5.11ft">5.11 ft</SelectItem>
                  <SelectItem value="6ft">6 ft</SelectItem>
                  <SelectItem value="above6">Above 6 ft</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label htmlFor="complexion">Complexion</Label>
              <Select value={formData.complexion || ''} onValueChange={(value) => handleInputChange('complexion', value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Select complexion" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="fair">Fair</SelectItem>
                  <SelectItem value="wheatish">Wheatish</SelectItem>
                  <SelectItem value="dusky">Dusky</SelectItem>
                  <SelectItem value="dark">Dark</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label htmlFor="rashi">Rashi</Label>
              <Select value={formData.rashi || ''} onValueChange={(value) => handleInputChange('rashi', value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Select rashi" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="aries">Aries (Mesh)</SelectItem>
                  <SelectItem value="taurus">Taurus (Vrishabh)</SelectItem>
                  <SelectItem value="gemini">Gemini (Mithun)</SelectItem>
                  <SelectItem value="cancer">Cancer (Kark)</SelectItem>
                  <SelectItem value="leo">Leo (Simha)</SelectItem>
                  <SelectItem value="virgo">Virgo (Kanya)</SelectItem>
                  <SelectItem value="libra">Libra (Tula)</SelectItem>
                  <SelectItem value="scorpio">Scorpio (Vrishchik)</SelectItem>
                  <SelectItem value="sagittarius">Sagittarius (Dhanu)</SelectItem>
                  <SelectItem value="capricorn">Capricorn (Makar)</SelectItem>
                  <SelectItem value="aquarius">Aquarius (Kumbh)</SelectItem>
                  <SelectItem value="pisces">Pisces (Meen)</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label htmlFor="nakshatra">Nakshatra</Label>
              <Input
                id="nakshatra"
                placeholder="Enter nakshatra"
                className="mt-1"
                value={formData.nakshatra || ''}
                onChange={(e) => handleInputChange('nakshatra', e.target.value)}
              />
            </div>

            <div>
              <Label htmlFor="gotra">Gotra</Label>
              <Input
                id="gotra"
                placeholder="Enter gotra"
                className="mt-1"
                value={formData.gotra || ''}
                onChange={(e) => handleInputChange('gotra', e.target.value)}
              />
            </div>

            <div>
              <Label htmlFor="education">Education</Label>
              <Input
                id="education"
                placeholder="Enter education details"
                className="mt-1"
                value={formData.education || ''}
                onChange={(e) => handleInputChange('education', e.target.value)}
              />
            </div>

            <div>
              <Label htmlFor="occupation">Occupation</Label>
              <Input
                id="occupation"
                placeholder="Enter occupation"
                className="mt-1"
                value={formData.occupation || ''}
                onChange={(e) => handleInputChange('occupation', e.target.value)}
              />
            </div>

            <div>
              <Label htmlFor="religion">Religion</Label>
              <Select value={formData.religion || ''} onValueChange={(value) => handleInputChange('religion', value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Select religion" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="hindu">Hindu</SelectItem>
                  <SelectItem value="muslim">Muslim</SelectItem>
                  <SelectItem value="christian">Christian</SelectItem>
                  <SelectItem value="sikh">Sikh</SelectItem>
                  <SelectItem value="jain">Jain</SelectItem>
                  <SelectItem value="buddhist">Buddhist</SelectItem>
                  <SelectItem value="other">Other</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label htmlFor="caste">Caste</Label>
              <Input
                id="caste"
                placeholder="Enter caste"
                className="mt-1"
                value={formData.caste || ''}
                onChange={(e) => handleInputChange('caste', e.target.value)}
              />
            </div>

            <div>
              <Label htmlFor="maritalStatus">Marital Status</Label>
              <Select value={formData.maritalStatus || ''} onValueChange={(value) => handleInputChange('maritalStatus', value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Select marital status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="never-married">Never Married</SelectItem>
                  <SelectItem value="divorced">Divorced</SelectItem>
                  <SelectItem value="widowed">Widowed</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label htmlFor="hobbies">Hobbies & Interests</Label>
              <Textarea
                id="hobbies"
                placeholder="Enter your hobbies and interests"
                className="mt-1"
                value={formData.hobbies || ''}
                onChange={(e) => handleInputChange('hobbies', e.target.value)}
              />
            </div>

            <div>
              <Label htmlFor="languages">Languages Known</Label>
              <Input
                id="languages"
                placeholder="Enter languages you know"
                className="mt-1"
                value={formData.languages || ''}
                onChange={(e) => handleInputChange('languages', e.target.value)}
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Family Details */}
      <Card>
        <CardHeader>
          <CardTitle>Family Details</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <Label htmlFor="fatherName">Father's Name</Label>
              <Input
                id="fatherName"
                placeholder="Enter father's name"
                className="mt-1"
                value={formData.fatherName || ''}
                onChange={(e) => handleInputChange('fatherName', e.target.value)}
              />
            </div>

            <div>
              <Label htmlFor="fatherOccupation">Father's Occupation</Label>
              <Input
                id="fatherOccupation"
                placeholder="Enter father's occupation"
                className="mt-1"
                value={formData.fatherOccupation || ''}
                onChange={(e) => handleInputChange('fatherOccupation', e.target.value)}
              />
            </div>

            <div>
              <Label htmlFor="motherName">Mother's Name</Label>
              <Input
                id="motherName"
                placeholder="Enter mother's name"
                className="mt-1"
                value={formData.motherName || ''}
                onChange={(e) => handleInputChange('motherName', e.target.value)}
              />
            </div>

            <div>
              <Label htmlFor="motherOccupation">Mother's Occupation</Label>
              <Input
                id="motherOccupation"
                placeholder="Enter mother's occupation"
                className="mt-1"
                value={formData.motherOccupation || ''}
                onChange={(e) => handleInputChange('motherOccupation', e.target.value)}
              />
            </div>

            <div>
              <Label htmlFor="siblings">Siblings</Label>
              <Input
                id="siblings"
                placeholder="Enter siblings details"
                className="mt-1"
                value={formData.siblings || ''}
                onChange={(e) => handleInputChange('siblings', e.target.value)}
              />
            </div>

            <div>
              <Label htmlFor="familyType">Family Type</Label>
              <Select value={formData.familyType || ''} onValueChange={(value) => handleInputChange('familyType', value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Select family type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="nuclear">Nuclear</SelectItem>
                  <SelectItem value="joint">Joint</SelectItem>
                  <SelectItem value="extended">Extended</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label htmlFor="familyIncome">Family Income</Label>
              <Select value={formData.familyIncome || ''} onValueChange={(value) => handleInputChange('familyIncome', value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Select family income" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="below-5lakh">Below ₹5 Lakh</SelectItem>
                  <SelectItem value="5-10lakh">₹5-10 Lakh</SelectItem>
                  <SelectItem value="10-20lakh">₹10-20 Lakh</SelectItem>
                  <SelectItem value="20-50lakh">₹20-50 Lakh</SelectItem>
                  <SelectItem value="above-50lakh">Above ₹50 Lakh</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Contact Details */}
      <Card>
        <CardHeader>
          <CardTitle>Contact Details</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <Label htmlFor="contactPerson">Contact Person</Label>
              <Input
                id="contactPerson"
                placeholder="Enter contact person name"
                className="mt-1"
                value={formData.contactPerson || ''}
                onChange={(e) => handleInputChange('contactPerson', e.target.value)}
              />
            </div>

            <div>
              <Label htmlFor="contactNumber">Contact Number</Label>
              <Input
                id="contactNumber"
                placeholder="Enter contact number"
                className={`mt-1 ${errors.contactNumber ? 'border-red-500' : ''}`}
                value={formData.contactNumber || ''}
                onChange={(e) => handleInputChange('contactNumber', e.target.value)}
              />
              {errors.contactNumber && <p className="text-red-500 text-sm mt-1">{errors.contactNumber}</p>}
            </div>

            <div>
              <Label htmlFor="email">Email ID</Label>
              <Input
                id="email"
                type="email"
                placeholder="Enter email address"
                className={`mt-1 ${errors.email ? 'border-red-500' : ''}`}
                value={formData.email || ''}
                onChange={(e) => handleInputChange('email', e.target.value)}
              />
              {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
            </div>

            <div>
              <Label htmlFor="address">Address</Label>
              <Textarea
                id="address"
                placeholder="Enter residential address"
                className="mt-1"
                value={formData.address || ''}
                onChange={(e) => handleInputChange('address', e.target.value)}
              />
            </div>

            <div>
              <Label htmlFor="city">City</Label>
              <Input
                id="city"
                placeholder="Enter city"
                className="mt-1"
                value={formData.city || ''}
                onChange={(e) => handleInputChange('city', e.target.value)}
              />
            </div>

            <div>
              <Label htmlFor="state">State</Label>
              <Input
                id="state"
                placeholder="Enter state"
                className="mt-1"
                value={formData.state || ''}
                onChange={(e) => handleInputChange('state', e.target.value)}
              />
            </div>

            <div>
              <Label htmlFor="country">Country</Label>
              <Input
                id="country"
                placeholder="Enter country"
                className="mt-1"
                value={formData.country || ''}
                onChange={(e) => handleInputChange('country', e.target.value)}
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Custom Fields */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            Custom Fields
            <Button type="button" variant="outline" size="sm" onClick={addCustomField}>
              <Plus className="w-4 h-4 mr-2" />
              Add Field
            </Button>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {customFields.map((field) => (
            <div key={field.id} className="flex gap-4 items-end">
              <div className="flex-1">
                <Label>Field Label</Label>
                <Input
                  placeholder="Enter field label"
                  value={field.label}
                  onChange={(e) => updateCustomField(field.id, { label: e.target.value })}
                />
              </div>
              <div className="flex-1">
                <Label>Field Value</Label>
                <Input
                  placeholder="Enter field value"
                  value={field.value}
                  onChange={(e) => updateCustomField(field.id, { value: e.target.value })}
                />
              </div>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => removeCustomField(field.id)}
              >
                <Trash2 className="w-4 h-4" />
              </Button>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Form Actions */}
      <div className="flex gap-4 pt-6">
        <Button variant="outline" type="button" onClick={resetForm}>
          Reset Form
        </Button>
        <Button type="submit" disabled={isLoading} className="flex-1">
          {isLoading ? 'Processing...' : 'Choose a Template'}
        </Button>
      </div>
    </form>
  )
}
