'use client'

import { useState, KeyboardEvent } from 'react'
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Eye, Download, Star } from 'lucide-react'
import { templates } from '@/lib/templates'
import type { Template } from '@/lib/types'
import { useBiodataStore } from '@/lib/store'

interface TemplateGalleryProps {
  onTemplateSelect: (template: Template) => void
  onPreview: (template: Template) => void
  highlightedId?: string
  onHighlightChange?: (id: string) => void
}

export default function TemplateGallery({ onTemplateSelect, onPreview, highlightedId, onHighlightChange }: TemplateGalleryProps) {
  const { selectedTemplate } = useBiodataStore()
  const [selectedCategory, setSelectedCategory] = useState<string>('all')

  const categories = [
    { id: 'all', name: 'All Templates' },
    { id: 'traditional', name: 'Traditional' },
    { id: 'modern', name: 'Modern' },
    { id: 'elegant', name: 'Elegant' },
    { id: 'simple', name: 'Simple' }
  ]

  const filteredTemplates = selectedCategory === 'all' 
    ? templates 
    : templates.filter(template => template.category === selectedCategory)

  const getPriceDisplay = (template: Template) => {
    if (!template.isPremium) {
      return <Badge variant="secondary" className="bg-green-100 text-green-800">Free</Badge>
    }
    return (
      <div className="text-right">
        <div className="text-lg font-bold text-green-600">₹{template.price}</div>
        <div className="text-xs text-gray-500">Premium</div>
      </div>
    )
  }

  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (filteredTemplates.length === 0) return
    const currentIndex = highlightedId ? filteredTemplates.findIndex(t => t.id === highlightedId) : -1
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      const nextIndex = (currentIndex + 1) % filteredTemplates.length
      const next = filteredTemplates[nextIndex]
      onPreview(next)
      onHighlightChange?.(next.id)
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      const prevIndex = (currentIndex - 1 + filteredTemplates.length) % filteredTemplates.length
      const prev = filteredTemplates[prevIndex]
      onPreview(prev)
      onHighlightChange?.(prev.id)
    } else if (e.key === 'Enter') {
      e.preventDefault()
      const selected = currentIndex >= 0 ? filteredTemplates[currentIndex] : filteredTemplates[0]
      onTemplateSelect(selected)
    }
  }

  return (
    <div className="space-y-4" tabIndex={0} onKeyDown={handleKeyDown}>
      {/* Templates Grid - Compact Cards */}
      <div className="grid grid-cols-1 gap-4">
        {filteredTemplates.slice(0, 4).map((template) => (
          <Card 
            key={template.id}
            className={`cursor-pointer hover:shadow-md transition-shadow duration-200 border ${highlightedId === template.id ? 'ring-2 ring-pink-500 border-pink-400' : 'border-gray-200'}`}
            onClick={() => onPreview(template)}
            onMouseEnter={() => {
              onPreview(template)
              onHighlightChange?.(template.id)
            }}
          >
            <CardContent className="p-4">
              <div className="flex gap-4">
                {/* Template Preview Image */}
                <div className="relative w-24 h-32 flex-shrink-0">
                  <img 
                    src={template.image} 
                    alt={template.name}
                    className="w-full h-full object-cover rounded-lg border border-gray-200"
                    onError={(e) => {
                      const target = e.target as HTMLImageElement
                      target.style.display = 'none'
                      target.parentElement!.innerHTML = `
                        <div class="w-full h-full flex items-center justify-center bg-gray-100 rounded-lg border border-gray-200">
                          <div class="text-center text-gray-400">
                            <div class="text-xs font-medium">Template</div>
                            <div class="text-xs">${template.name}</div>
                          </div>
                        </div>
                      `
                    }}
                  />
                  {/* Price Tag */}
                  <div className="absolute -top-2 -left-2 bg-red-500 text-white text-xs px-2 py-1 rounded-full font-semibold">
                    {template.isPremium ? `$${template.price}` : 'Free'}
                  </div>
                </div>
                
                {/* Template Info */}
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="font-semibold text-gray-800 text-sm truncate">
                      {template.name}
                    </h3>
                  </div>
                  
                  {/* Sample Data Preview */}
                  <div className="space-y-1 text-xs text-gray-600">
                    <div className="flex">
                      <span className="font-medium w-20">Date of Birth:</span>
                      <span>03 November 1995</span>
                    </div>
                    <div className="flex">
                      <span className="font-medium w-20">Place of Birth:</span>
                      <span>New Delhi</span>
                    </div>
                    <div className="flex">
                      <span className="font-medium w-20">Education:</span>
                      <span>B.Tech Computer Science</span>
                    </div>
                    <div className="flex">
                      <span className="font-medium w-20">Occupation:</span>
                      <span>Software Engineer</span>
                    </div>
                  </div>
                  
                  {/* Sample Sections */}
                  <div className="mt-2 space-y-1">
                    <div className="text-xs font-semibold text-red-800 bg-red-50 px-2 py-1 rounded inline-block">
                      PERSONAL DETAILS
                    </div>
                    <div className="text-xs font-semibold text-red-800 bg-red-50 px-2 py-1 rounded inline-block ml-1">
                      FAMILY DETAILS
                    </div>
                  </div>
                </div>
                
                {/* Action Button */}
                <div className="flex-shrink-0 flex items-center">
                  <Button
                    size="sm"
                    className="bg-red-500 hover:bg-red-600 text-white text-xs px-3 py-1 h-8"
                    onClick={(e) => {
                      e.stopPropagation()
                      onTemplateSelect(template)
                    }}
                  >
                    {template.isPremium ? 'Select' : 'Use Free'}
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Checkout Button */}
      <div className="pt-4">
        <Button 
          className="w-full bg-red-500 hover:bg-red-600 text-white py-3 text-lg font-semibold"
          onClick={() => {
            // Handle checkout
            console.log('Checkout clicked')
          }}
        >
          Checkout & Download
        </Button>
      </div>
    </div>
  )
}
