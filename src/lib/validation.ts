import { z } from 'zod'

export const biodataSchema = z.object({
  // Required fields
  name: z.string().min(1, 'Name is required'),
  dateOfBirth: z.string().min(1, 'Date of birth is required'),
  placeOfBirth: z.string().min(1, 'Place of birth is required'),
  
  // Optional fields
  timeOfBirth: z.string().optional(),
  rashi: z.string().optional(),
  nakshatra: z.string().optional(),
  complexion: z.string().optional(),
  height: z.string().optional(),
  gotra: z.string().optional(),
  education: z.string().optional(),
  occupation: z.string().optional(),
  religion: z.string().optional(),
  caste: z.string().optional(),
  maritalStatus: z.string().optional(),
  hobbies: z.string().optional(),
  languages: z.string().optional(),
  
  // Family details
  fatherName: z.string().optional(),
  fatherOccupation: z.string().optional(),
  motherName: z.string().optional(),
  motherOccupation: z.string().optional(),
  siblings: z.string().optional(),
  familyType: z.string().optional(),
  familyIncome: z.string().optional(),
  
  // Contact details
  contactPerson: z.string().optional(),
  contactNumber: z.string().optional(),
  email: z.string().email('Please enter a valid email address').optional().or(z.literal('')),
  address: z.string().optional(),
  city: z.string().optional(),
  state: z.string().optional(),
  country: z.string().optional(),
})

export type BiodataFormData = z.infer<typeof biodataSchema>

export const validateForm = (data: Partial<BiodataFormData>) => {
  try {
    biodataSchema.parse(data)
    return { isValid: true, errors: {} }
  } catch (error) {
    if (error instanceof z.ZodError) {
      const errors: Record<string, string> = {}
      error.errors.forEach((err) => {
        if (err.path[0]) {
          errors[err.path[0] as string] = err.message
        }
      })
      return { isValid: false, errors }
    }
    return { isValid: false, errors: { general: 'Validation failed' } }
  }
}
