import { create } from 'zustand'
import { persist, createJSONStorage } from 'zustand/middleware'
import { BiodataForm, Template, PaymentData, Language } from './types'

interface BiodataStore {
  // Form data
  formData: Partial<BiodataForm>
  setFormData: (data: Partial<BiodataForm>) => void
  updateFormField: (field: keyof BiodataForm, value: any) => void
  resetForm: () => void
  
  // Template selection
  selectedTemplate: Template | null
  setSelectedTemplate: (template: Template | null) => void
  
  // Payment
  paymentData: PaymentData | null
  setPaymentData: (data: PaymentData | null) => void
  
  // UI state
  currentStep: number
  setCurrentStep: (step: number) => void
  
  // Language
  language: Language
  setLanguage: (language: Language) => void
  
  // Photo
  photo: File | string | null
  setPhoto: (photo: File | string | null) => void
}

const initialFormData: Partial<BiodataForm> = {
  name: 'Siddhesh Nitin',
  dateOfBirth: '2025-10-02',
  placeOfBirth: 'Pune',
  timeOfBirth: '10:30',
  rashi: 'taurus',
  nakshatra: 'Rohini',
  complexion: 'fair',
  height: '5.5ft',
  gotra: 'Kashyap',
  education: 'B.Tech Computer Science',
  occupation: 'Software Engineer',
  religion: 'hindu',
  caste: 'Brahmin',
  maritalStatus: 'never-married',
  hobbies: 'Reading, Music, Travel',
  languages: 'English, Hindi, Marathi',
  fatherName: 'Nitin Kumar',
  fatherOccupation: 'Business',
  motherName: 'Anita Devi',
  motherOccupation: 'Homemaker',
  siblings: '1 Sister',
  familyType: 'nuclear',
  familyIncome: '10-20lakh',
  contactPerson: 'Siddhesh',
  contactNumber: '+91 98765 43210',
  email: 'siddhesh@example.com',
  address: '123, MG Road, Pune',
  city: 'Pune',
  state: 'Maharashtra',
  country: 'India',
  customFields: []
}

export const useBiodataStore = create<BiodataStore>()(
  persist(
    (set, get) => ({
      // Form data
      formData: initialFormData,
      setFormData: (data) => set({ formData: { ...get().formData, ...data } }),
      updateFormField: (field, value) => 
        set({ formData: { ...get().formData, [field]: value } }),
      resetForm: () => set({ formData: initialFormData }),
      
      // Template selection
      selectedTemplate: null,
      setSelectedTemplate: (template) => set({ selectedTemplate: template }),
      
      // Payment
      paymentData: null,
      setPaymentData: (data) => set({ paymentData: data }),
      
      // UI state
      currentStep: 1,
      setCurrentStep: (step) => set({ currentStep: step }),
      
      // Language
      language: 'en',
      setLanguage: (language) => set({ language }),
      
      // Photo
      photo: null,
      setPhoto: (photo) => set({ photo })
    }),
    {
      name: 'biodata-store',
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        formData: state.formData,
        selectedTemplate: state.selectedTemplate,
        language: state.language
      })
    }
  )
)
