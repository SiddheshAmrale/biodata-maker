import { Template } from './types'

export const templates: Template[] = [
  {
    id: 'template1',
    name: 'Classic Traditional',
    description: 'Traditional design with elegant styling and warm colors',
    price: 0,
    currency: 'INR',
    category: 'traditional',
    image: '/template-images/template1.png',
    previewImage: '/template-images/template1.png',
    isPremium: false,
    tags: ['traditional', 'classic', 'free']
  },
  {
    id: 'template2',
    name: 'Modern Elegant',
    description: 'Modern design with clean lines and professional appearance',
    price: 5,
    currency: 'USD',
    category: 'modern',
    image: '/template-images/template2.png',
    previewImage: '/template-images/template2.png',
    isPremium: true,
    tags: ['modern', 'elegant', 'premium']
  },
  {
    id: 'template3',
    name: 'Premium Professional',
    description: 'Premium design with sophisticated layout and colors',
    price: 5,
    currency: 'USD',
    category: 'elegant',
    image: '/template-images/template3.png',
    previewImage: '/template-images/template3.png',
    isPremium: true,
    tags: ['premium', 'professional', 'sophisticated']
  }
]

export const getTemplateById = (id: string): Template | undefined => {
  return templates.find(template => template.id === id)
}

export const getTemplatesByCategory = (category: string): Template[] => {
  return templates.filter(template => template.category === category)
}

export const getFreeTemplates = (): Template[] => {
  return templates.filter(template => !template.isPremium)
}

export const getPremiumTemplates = (): Template[] => {
  return templates.filter(template => template.isPremium)
}
