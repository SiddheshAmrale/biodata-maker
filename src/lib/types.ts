export interface BiodataForm {
  // Personal Details
  name: string
  dateOfBirth: string
  placeOfBirth: string
  timeOfBirth: string
  rashi: string
  nakshatra: string
  complexion: string
  height: string
  gotra: string
  education: string
  occupation: string
  religion: string
  caste: string
  maritalStatus: string
  hobbies: string
  languages: string
  
  // Family Details
  fatherName: string
  fatherOccupation: string
  motherName: string
  motherOccupation: string
  siblings: string
  familyType: string
  familyIncome: string
  
  // Contact Details
  contactPerson: string
  contactNumber: string
  email: string
  address: string
  city: string
  state: string
  country: string
  
  // Additional Fields
  customFields: CustomField[]
  photo?: File | string
}

export interface CustomField {
  id: string
  label: string
  value: string
  type: 'text' | 'select' | 'textarea'
}

export interface Template {
  id: string
  name: string
  description: string
  price: number
  currency: 'INR' | 'USD'
  category: 'traditional' | 'modern' | 'elegant' | 'simple'
  image: string
  previewImage: string
  isPremium: boolean
  tags: string[]
}

export interface PaymentData {
  templateId: string
  amount: number
  currency: string
  orderId: string
  paymentId?: string
  status: 'pending' | 'success' | 'failed'
}

export interface FormErrors {
  [key: string]: string
}

export type Language = 'en' | 'hi' | 'mr' | 'gu'
