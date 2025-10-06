'use client'

import { useState } from 'react'
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Star, User, Heart, Phone, Download, Eye, X } from 'lucide-react'
import BiodataFormComponent from '@/components/BiodataForm'
import PhotoUpload from '@/components/PhotoUpload'
import TemplateGallery from '@/components/TemplateGallery'
import TemplatePreview from '@/components/TemplatePreview'
import PaymentModal from '@/components/PaymentModal'
import FAQ from '@/components/FAQ'
import { useBiodataStore } from '@/lib/store'
import { BiodataForm, Template } from '@/lib/types'
import { templates } from '@/lib/templates'
import { generateBiodataPDF, downloadPDF } from '@/lib/pdfGenerator'

export default function Home() {
  const { currentStep, setCurrentStep, selectedTemplate, setSelectedTemplate } = useBiodataStore()
  const [isLoading, setIsLoading] = useState(false)
  const [previewTemplate, setPreviewTemplate] = useState<Template | null>(null)
  const [showPaymentModal, setShowPaymentModal] = useState(false)

  const scrollToForm = () => {
    const formElement = document.getElementById('biodata-form')
    if (formElement) {
      formElement.scrollIntoView({ behavior: 'smooth' })
    }
  }

  const handleFormSubmit = async (data: BiodataForm) => {
    setIsLoading(true)
    // Simulate form processing
    await new Promise(resolve => setTimeout(resolve, 1000))
    setIsLoading(false)
    setCurrentStep(2)
  }

  const handleTemplateSelect = (template: Template) => {
    setSelectedTemplate(template)
    setCurrentStep(3)
  }

  const handleTemplatePreview = (template: Template) => {
    setPreviewTemplate(template)
  }

  const handlePaymentSuccess = async () => {
    setShowPaymentModal(false)
    setCurrentStep(4)
    
    // Generate and download PDF
    if (selectedTemplate) {
      try {
        const { formData, photo } = useBiodataStore.getState()
        const pdfBlob = await generateBiodataPDF({
          template: selectedTemplate,
          formData: formData as BiodataForm,
          photo: photo || undefined
        })
        
        const filename = `${formData.name || 'biodata'}_${selectedTemplate.name.toLowerCase().replace(/\s+/g, '_')}.pdf`
        downloadPDF(pdfBlob, filename)
        
        alert(`Payment successful! Your ${selectedTemplate.name} biodata has been generated and downloaded.`)
      } catch (error) {
        console.error('PDF generation failed:', error)
        alert('Payment successful! However, there was an issue generating the PDF. Please contact support.')
      }
    }
  }

  const renderStepContent = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="grid lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <div className="lg:col-span-2">
              <BiodataFormComponent onSubmit={handleFormSubmit} isLoading={isLoading} />
            </div>
            <div>
              <PhotoUpload />
            </div>
          </div>
        )
      
      case 2:
        return (
          <div className="grid lg:grid-cols-2 gap-6 max-w-7xl mx-auto h-[80vh]">
            {/* Left side - Preview */}
            <div className="bg-white rounded-lg shadow-lg overflow-hidden">
              <div className="bg-gray-50 px-4 py-3 border-b">
                <h3 className="text-lg font-semibold text-gray-800">Preview</h3>
              </div>
              <div className="p-4 h-full overflow-y-auto">
                <div className="relative max-w-md mx-auto" style={{ minHeight: '600px' }}>
                  {/* Use actual template image as background */}
                  <div className="relative rounded-lg overflow-hidden" style={{ minHeight: '600px' }}>
                    {/* Template Background Image */}
                    <img 
                      src="/template-images/template1.png" 
                      alt="Template Preview"
                      className="w-full h-full object-cover"
                      style={{ minHeight: '600px' }}
                    />
                    
                    {/* User Data Overlay - Positioned based on template design */}
                    <div className="absolute inset-0">
                      {/* Name - Positioned based on template design */}
                      <div className="absolute top-20 left-1/2 transform -translate-x-1/2">
                        <div className="text-lg font-bold text-gray-800 text-center">
                          {useBiodataStore.getState().formData.name || 'Your Name'}
                        </div>
                      </div>
                      
                      {/* Personal Details - Positioned based on template */}
                      <div className="absolute top-32 left-8 right-8">
                        <div className="space-y-1 text-sm">
                          <div className="flex justify-between">
                            <span className="font-medium text-gray-700">Name :</span>
                            <span className="text-gray-800">{useBiodataStore.getState().formData.name || 'Your Name'}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="font-medium text-gray-700">Date Of Birth :</span>
                            <span className="text-gray-800">{useBiodataStore.getState().formData.dateOfBirth || 'DD/MM/YYYY'}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="font-medium text-gray-700">Place Of Birth :</span>
                            <span className="text-gray-800">{useBiodataStore.getState().formData.placeOfBirth || 'Place of Birth'}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="font-medium text-gray-700">Height :</span>
                            <span className="text-gray-800">{useBiodataStore.getState().formData.height || 'Height'}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="font-medium text-gray-700">Education :</span>
                            <span className="text-gray-800">{useBiodataStore.getState().formData.education || 'Education'}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="font-medium text-gray-700">Occupation :</span>
                            <span className="text-gray-800">{useBiodataStore.getState().formData.occupation || 'Occupation'}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="font-medium text-gray-700">Complexion :</span>
                            <span className="text-gray-800">{useBiodataStore.getState().formData.complexion || 'Complexion'}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="font-medium text-gray-700">Rashi :</span>
                            <span className="text-gray-800">{useBiodataStore.getState().formData.rashi || 'Rashi'}</span>
                          </div>
                        </div>
                      </div>
                      
                      {/* Family Details - Positioned based on template */}
                      <div className="absolute top-48 left-8 right-8">
                        <div className="space-y-1 text-sm">
                          <div className="flex justify-between">
                            <span className="font-medium text-gray-700">Father's Name :</span>
                            <span className="text-gray-800">{useBiodataStore.getState().formData.fatherName || 'Father\'s Name'}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="font-medium text-gray-700">Father's Occupation :</span>
                            <span className="text-gray-800">{useBiodataStore.getState().formData.fatherOccupation || 'Father\'s Occupation'}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="font-medium text-gray-700">Mother's Name :</span>
                            <span className="text-gray-800">{useBiodataStore.getState().formData.motherName || 'Mother\'s Name'}</span>
                          </div>
                        </div>
                      </div>
                      
                      {/* Contact Details - Positioned based on template */}
                      <div className="absolute top-60 left-8 right-8">
                        <div className="space-y-1 text-sm">
                          <div className="flex justify-between">
                            <span className="font-medium text-gray-700">Contact Number :</span>
                            <span className="text-gray-800">{useBiodataStore.getState().formData.contactNumber || 'Contact Number'}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="font-medium text-gray-700">Email :</span>
                            <span className="text-gray-800">{useBiodataStore.getState().formData.email || 'Email Address'}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="font-medium text-gray-700">Address :</span>
                            <span className="text-gray-800">{useBiodataStore.getState().formData.address || 'Address'}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* Information Box */}
                <div className="mt-4 bg-gray-100 rounded-lg p-3 flex items-center">
                  <div className="w-5 h-5 bg-blue-500 rounded-full flex items-center justify-center mr-3">
                    <span className="text-white text-xs font-bold">i</span>
                  </div>
                  <span className="text-sm text-gray-600">
                    Some details are hidden in this preview. Download the biodata for the full version without watermarks.
                  </span>
                </div>
              </div>
            </div>

            {/* Right side - Template selection */}
            <div className="bg-white rounded-lg shadow-lg overflow-hidden">
              <div className="bg-gray-50 px-4 py-3 border-b flex justify-between items-center">
                <h3 className="text-lg font-semibold text-gray-800">Select Template</h3>
                <button className="text-gray-400 hover:text-gray-600">
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="p-4 h-full overflow-y-auto">
                <TemplateGallery
                  onTemplateSelect={handleTemplateSelect}
                  onPreview={handleTemplatePreview}
                />
              </div>
            </div>
          </div>
        )
      
      case 3:
        return (
          <div className="max-w-4xl mx-auto text-center">
            <Card>
              <CardHeader>
                <CardTitle className="text-2xl">Template Selected</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {selectedTemplate && (
                  <>
                    <div className="flex justify-center">
                      <div className="w-32 h-32 bg-gray-100 rounded-lg border-2 border-gray-200 flex items-center justify-center">
                        <div className="text-center">
                          <div className="text-sm font-medium">{selectedTemplate.name}</div>
                          <div className="text-xs text-gray-500">Template Preview</div>
                        </div>
                      </div>
                    </div>
                    
                    <div className="space-y-4">
                      <h3 className="text-xl font-semibold">{selectedTemplate.name}</h3>
                      <p className="text-gray-600">{selectedTemplate.description}</p>
                      
                      <div className="flex justify-center gap-2">
                        {selectedTemplate.tags.map((tag) => (
                          <Badge key={tag} variant="outline">
                            {tag}
                          </Badge>
                        ))}
                      </div>
                      
                      <div className="text-2xl font-bold text-green-600">
                        {selectedTemplate.isPremium ? `₹${selectedTemplate.price}` : 'Free'}
                      </div>
                    </div>
                    
                    <div className="flex gap-4 justify-center">
                      <Button variant="outline" onClick={() => setCurrentStep(2)}>
                        Back to Templates
                      </Button>
                      <Button onClick={() => setShowPaymentModal(true)}>
                        <Download className="w-4 h-4 mr-2" />
                        Proceed to Payment
                      </Button>
                    </div>
                  </>
                )}
              </CardContent>
            </Card>
          </div>
        )
      
      case 4:
        return (
          <div className="max-w-2xl mx-auto text-center">
            <Card>
              <CardContent className="p-8">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Download className="w-8 h-8 text-green-600" />
                </div>
                <h2 className="text-2xl font-bold mb-4">Biodata Generated Successfully!</h2>
                <p className="text-gray-600 mb-6">
                  Your beautiful biodata has been generated and is ready for download.
                </p>
                <div className="space-y-4">
                  <Button 
                    className="w-full"
                    onClick={async () => {
                      if (selectedTemplate) {
                        try {
                          const { formData, photo } = useBiodataStore.getState()
                          const pdfBlob = await generateBiodataPDF({
                            template: selectedTemplate,
                            formData: formData as BiodataForm,
                            photo: photo || undefined
                          })
                          
                          const filename = `${formData.name || 'biodata'}_${selectedTemplate.name.toLowerCase().replace(/\s+/g, '_')}.pdf`
                          downloadPDF(pdfBlob, filename)
                        } catch (error) {
                          console.error('PDF generation failed:', error)
                          alert('Failed to generate PDF. Please try again.')
                        }
                      }
                    }}
                  >
                    <Download className="w-4 h-4 mr-2" />
                    Download PDF
                  </Button>
                  <Button variant="outline" onClick={() => {
                    setCurrentStep(1)
                    setSelectedTemplate(null)
                  }}>
                    Create Another Biodata
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        )
      
      default:
        return null
    }
  }

  return (
    <main className="min-h-screen">
      {/* Header */}
      <header className="bg-gradient-to-r from-purple-500 via-pink-500 to-orange-400 relative overflow-hidden">
        <div className="container mx-auto px-4 py-6">
          {/* Navigation */}
          <nav className="flex justify-between items-center mb-16">
            <div className="text-white text-xl font-semibold">
              biodatamaker.app
            </div>
            <div>
              <a href="#" className="text-white hover:text-gray-200">Blog</a>
            </div>
          </nav>

          {/* Hero Section */}
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="text-white">
              <h1 className="text-4xl lg:text-5xl font-bold mb-6 text-gray-800">
                The Ultimate Marriage Biodata Maker
              </h1>
              <p className="text-lg mb-8 text-gray-700">
                Create beautiful biodata for marriage with just a few clicks! Easy to use, fully customizable, elegantly designed marriage biodata formats
              </p>
              <Button
                onClick={scrollToForm}
                className="bg-pink-600 hover:bg-pink-700 text-white px-8 py-3 rounded-full text-lg font-semibold mb-4"
              >
                Create My Biodata
              </Button>
              <div className="flex items-center text-sm text-gray-700">
                <span className="mr-2">•</span>
                <span>81 biodatas created today</span>
              </div>
            </div>

            {/* Sample Biodata Images */}
            <div className="relative">
              <div className="grid grid-cols-3 gap-4 transform rotate-12">
                {/* Biodata Template 1 - Traditional Orange */}
                <div className="bg-white rounded-lg shadow-lg p-4 h-64 w-40 overflow-hidden">
                  <div className="border-4 border-orange-300 h-full p-2">
                    <div className="text-center mb-2">
                      <div className="w-8 h-8 bg-orange-100 rounded-full mx-auto mb-1"></div>
                      <div className="text-xs font-bold text-orange-600">MARRIAGE BIODATA</div>
                    </div>
                    <div className="space-y-1 text-xs">
                      <div className="bg-orange-100 p-1 rounded text-center">
                        <div className="font-semibold">Mahima Jain Aggarwal</div>
                      </div>
                      <div className="grid grid-cols-2 gap-1 text-xs">
                        <div>Date of Birth:</div>
                        <div>30 November 1994</div>
                        <div>Time of Birth:</div>
                        <div>7:30 PM</div>
                        <div>Place of Birth:</div>
                        <div>New Delhi</div>
                        <div>Rashi:</div>
                        <div>Mithun</div>
                      </div>
                      <div className="bg-orange-100 p-1 rounded text-center mt-2">
                        <div className="text-xs font-semibold">PERSONAL DETAILS</div>
                      </div>
                      <div className="text-xs space-y-1">
                        <div>Height: 5'4"</div>
                        <div>Complexion: Fair</div>
                        <div>Education: B.Com</div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Biodata Template 2 - Elegant Red */}
                <div className="bg-white rounded-lg shadow-lg p-4 h-64 w-40 mt-8 overflow-hidden">
                  <div className="border-2 border-red-400 h-full p-2 bg-gradient-to-b from-red-50 to-white">
                    <div className="text-center mb-2">
                      <div className="w-12 h-12 bg-red-100 rounded-full mx-auto mb-1 flex items-center justify-center">
                        <Heart className="w-6 h-6 text-red-500" />
                      </div>
                      <div className="text-xs font-bold text-red-600 border-b border-red-200 pb-1">BIODATA FOR MARRIAGE</div>
                    </div>
                    <div className="space-y-1 text-xs">
                      <div className="bg-red-100 p-1 rounded text-center">
                        <div className="font-semibold text-red-800">Rajesh Kumar</div>
                        <div className="text-xs">Son of Sh. Ramesh Kumar</div>
                      </div>
                      <div className="text-xs space-y-1">
                        <div className="flex justify-between">
                          <span>DOB:</span>
                          <span>15/03/1992</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Height:</span>
                          <span>5'8"</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Education:</span>
                          <span>B.Tech</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Profession:</span>
                          <span>Software Engineer</span>
                        </div>
                      </div>
                      <div className="bg-red-100 p-1 rounded text-center mt-2">
                        <div className="text-xs font-semibold text-red-800">FAMILY DETAILS</div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Biodata Template 3 - Modern Blue */}
                <div className="bg-white rounded-lg shadow-lg p-4 h-64 w-40 mt-4 overflow-hidden">
                  <div className="border-l-4 border-blue-500 h-full p-2">
                    <div className="text-center mb-2">
                      <div className="w-10 h-10 bg-blue-100 rounded-full mx-auto mb-1 flex items-center justify-center">
                        <User className="w-5 h-5 text-blue-600" />
                      </div>
                      <div className="text-xs font-bold text-blue-600">MARRIAGE PROPOSAL</div>
                    </div>
                    <div className="space-y-1 text-xs">
                      <div className="bg-blue-50 p-1 rounded">
                        <div className="font-semibold text-blue-800 text-center">Priya Sharma</div>
                      </div>
                      <div className="space-y-1 text-xs">
                        <div className="grid grid-cols-2 gap-1">
                          <div className="text-gray-600">Age:</div>
                          <div>26 Years</div>
                          <div className="text-gray-600">Height:</div>
                          <div>5'3"</div>
                          <div className="text-gray-600">Religion:</div>
                          <div>Hindu</div>
                          <div className="text-gray-600">Caste:</div>
                          <div>Brahmin</div>
                          <div className="text-gray-600">Education:</div>
                          <div>MBA</div>
                          <div className="text-gray-600">Occupation:</div>
                          <div>Marketing Manager</div>
                        </div>
                      </div>
                      <div className="bg-blue-50 p-1 rounded mt-2">
                        <div className="text-xs font-semibold text-blue-800 text-center">CONTACT INFO</div>
                        <div className="flex items-center justify-center mt-1">
                          <Phone className="w-3 h-3 text-blue-600 mr-1" />
                          <span className="text-xs">+91 98765 43210</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Templates Section */}
      <section className="bg-purple-100 py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-800 mb-6">
            Beautifully Handcrafted Marriage Biodata Templates
          </h2>
          <p className="text-lg text-gray-600 mb-12 max-w-3xl mx-auto">
            We have designed the best looking, well formatted marriage biodata formats for you to just choose and make biodata without any hassle. No need to invest time on layouts, designs and getting that perfect biodata for marriage.
          </p>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {templates.slice(0, 3).map((template) => (
              <div key={template.id} className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
                <div className={`h-80 p-6 ${
                  template.category === 'traditional' ? 'bg-gradient-to-b from-orange-100 to-orange-200' :
                  template.category === 'elegant' ? 'bg-gradient-to-b from-red-100 to-red-200' :
                  'bg-gradient-to-b from-blue-100 to-blue-200'
                }`}>
                  <div className="w-full h-full bg-white rounded border-4 border-gray-300 p-4 overflow-hidden flex items-center justify-center">
                    <div className="text-center">
                      <div className={`text-2xl font-bold mb-2 ${
                        template.category === 'traditional' ? 'text-orange-600' :
                        template.category === 'elegant' ? 'text-red-600' :
                        'text-blue-600'
                      }`}>
                        {template.name}
                      </div>
                      <p className="text-sm text-gray-600">Premium Design</p>
                    </div>
                  </div>
                </div>
                <div className="p-4">
                  <div className="flex justify-between items-center mb-3">
                    <h3 className="font-semibold text-gray-800">{template.name}</h3>
                    <span className="text-2xl font-bold text-green-600">
                      {template.isPremium ? `₹${template.price}` : 'Free'}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600 mb-4">{template.description}</p>
                  <Button
                    onClick={() => scrollToForm()}
                    className="w-full bg-pink-600 hover:bg-pink-700"
                  >
                    Choose This Template
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Form Section */}
      <section id="biodata-form" className="bg-gradient-to-r from-purple-500 via-pink-500 to-orange-400 py-16">
        <div className="container mx-auto px-4">
          <div className="text-center text-white mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">Marriage Biodata Form</h2>
            <p className="text-lg">Start creating your Marriage Biodata</p>
          </div>

          {renderStepContent()}
        </div>
      </section>

      {/* Three Steps Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-800 mb-6">
              Create your Perfect Marriage Biodata in Just 3 Easy Steps
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <div className="text-center">
              <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-orange-600">1</span>
              </div>
              <h3 className="text-xl font-semibold mb-4 text-gray-800">Enter your information</h3>
              <p className="text-gray-600">
                Simply add your personal, family, and contact details. You can also add a profile photo for your biodata
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-orange-600">2</span>
              </div>
              <h3 className="text-xl font-semibold mb-4 text-gray-800">Choose the template</h3>
              <p className="text-gray-600">
                Create biodata with our wide variety of well-designed templates. Just select the template and we will do the rest.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-green-600">3</span>
              </div>
              <h3 className="text-xl font-semibold mb-4 text-gray-800">Download the PDF</h3>
              <p className="text-gray-600">
                Everything is done now, you will get your beautiful biodata in the PDF format. Thanks for using our marriage biodata maker!!
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Section */}
      <section className="py-16 bg-red-900 text-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold mb-6">
              Why Choose Our Marriage Biodata Maker
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <div className="text-center">
              <div className="w-16 h-16 bg-orange-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Star className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-4">Easy to use</h3>
              <p className="text-red-100">
                No Sign up / Registration required. Enter your details, choose template and voila!! Your biodata in PDF format is ready.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-orange-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Star className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-4">Customization made simple</h3>
              <p className="text-red-100">
                You have full control of what you want in your marriage biodata. You can add new fields and delete or rename the existing fields.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-orange-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Star className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-4">Great Looking Templates</h3>
              <p className="text-red-100">
                We have designed these templates which are unique, clean and perfect for a matrimonial biodata
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Wall of Love */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-800 mb-6">
              Wall of Love
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {/* Testimonial 1 */}
            <Card className="p-6">
              <CardContent className="p-0">
                <div className="flex items-center mb-4">
                  <div className="w-10 h-10 bg-gray-300 rounded-full mr-3"></div>
                  <div>
                    <h4 className="font-semibold">Vinod Jethwa</h4>
                    <p className="text-sm text-gray-500">Jan 8, 2025</p>
                  </div>
                </div>
                <div className="flex mb-2">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <h5 className="font-semibold mb-2">Seamless work and less time consuming</h5>
                <p className="text-sm text-gray-600">
                  its seamless work and less time consuming, just have your details ready for input and off you go choosing your desierd templet.
                </p>
              </CardContent>
            </Card>

            {/* Testimonial 2 */}
            <Card className="p-6">
              <CardContent className="p-0">
                <div className="flex items-center mb-4">
                  <div className="w-10 h-10 bg-gray-300 rounded-full mr-3"></div>
                  <div>
                    <h4 className="font-semibold">Swapna Honakeri</h4>
                    <p className="text-sm text-gray-500">Feb 22, 2025</p>
                  </div>
                </div>
                <div className="flex mb-2">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <h5 className="font-semibold mb-2">WORTH PAYING AMOUNT HERE!!!!!!</h5>
                <p className="text-sm text-gray-600">
                  WORTH PAYING AMOUNT HERE!!!!!! THANKYOU SO MUCH BIODATAMAKER
                </p>
              </CardContent>
            </Card>

            {/* Testimonial 3 */}
            <Card className="p-6">
              <CardContent className="p-0">
                <div className="flex items-center mb-4">
                  <div className="w-10 h-10 bg-gray-300 rounded-full mr-3"></div>
                  <div>
                    <h4 className="font-semibold">Prof. P.G. Bebington</h4>
                    <p className="text-sm text-gray-500">Jan 26, 2025</p>
                  </div>
                </div>
                <div className="flex mb-2">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <h5 className="font-semibold mb-2">Ease of use</h5>
                <p className="text-sm text-gray-600">
                  Ease of use. Relevant information. Good-looking templates. Thanks.
                </p>
              </CardContent>
            </Card>

            {/* Testimonial 4 */}
            <Card className="p-6">
              <CardContent className="p-0">
                <div className="flex items-center mb-4">
                  <div className="w-10 h-10 bg-gray-300 rounded-full mr-3"></div>
                  <div>
                    <h4 className="font-semibold">Nehal Patel</h4>
                    <p className="text-sm text-gray-500">Sep 17, 2024</p>
                  </div>
                </div>
                <div className="flex mb-2">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <h5 className="font-semibold mb-2">Excellent Website</h5>
                <p className="text-sm text-gray-600">
                  Excellent website to create Bio-data.very good formats are available and most exciting QR code.
                </p>
              </CardContent>
            </Card>

            {/* Testimonial 5 */}
            <Card className="p-6">
              <CardContent className="p-0">
                <div className="flex items-center mb-4">
                  <div className="w-10 h-10 bg-gray-300 rounded-full mr-3"></div>
                  <div>
                    <h4 className="font-semibold">Arman</h4>
                    <p className="text-sm text-gray-500">Sep 18, 2024</p>
                  </div>
                </div>
                <div className="flex mb-2">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <h5 className="font-semibold mb-2">Team is very amazing</h5>
                <p className="text-sm text-gray-600">
                  Team is very amazing, even I have prepared the biodata from their site then also they allow us to make changes when I reached to their team.
                </p>
              </CardContent>
            </Card>

            {/* Testimonial 6 */}
            <Card className="p-6">
              <CardContent className="p-0">
                <div className="flex items-center mb-4">
                  <div className="w-10 h-10 bg-gray-300 rounded-full mr-3"></div>
                  <div>
                    <h4 className="font-semibold">Mayank Trivedi</h4>
                    <p className="text-sm text-gray-500">Jan 1, 2025</p>
                  </div>
                </div>
                <div className="flex mb-2">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <h5 className="font-semibold mb-2">Very Beautiful templates</h5>
                <p className="text-sm text-gray-600">
                  Very Beautiful templates available as per your need and it was quiet simple to enter the details. I would highly recommend this website.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <FAQ />

      {/* Final CTA Section */}
      <section className="py-16 bg-gradient-to-r from-blue-100 to-purple-100">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-800 mb-6">
            Creating a Marriage Biodata is a meaningful step in your journey towards finding the right life partner.
          </h2>
          <p className="text-lg text-gray-600 mb-8">
            Start your journey with us today!
          </p>
          <Button
            onClick={scrollToForm}
            className="bg-pink-600 hover:bg-pink-700 text-white px-8 py-3 rounded-full text-lg font-semibold"
          >
            Create My Biodata
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <h3 className="text-lg font-semibold mb-4">About Us</h3>
              <p className="text-gray-300 text-sm mb-4">
                Welcome to our online matrimonial biodata maker! We are a team of dedicated professionals with a passion for making the process of creating a biodata simple, easy, and enjoyable.
              </p>
              <p className="text-gray-300 text-sm">
                We understand the importance of finding the right match and believe that a great biodata is the first step in that journey.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold mb-4">Connect with us</h3>
              <div className="flex space-x-3 mb-4">
                <div className="w-8 h-8 bg-gray-600 rounded"></div>
                <div className="w-8 h-8 bg-gray-600 rounded"></div>
                <div className="w-8 h-8 bg-gray-600 rounded"></div>
                <div className="w-8 h-8 bg-gray-600 rounded"></div>
              </div>
              <div className="flex items-center space-x-2">
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <span className="text-xl font-bold">4.6</span>
              </div>
              <a href="#" className="text-sm text-blue-400 hover:underline">Read our reviews</a>
            </div>

            <div>
              <h3 className="text-lg font-semibold mb-4">Support</h3>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="text-gray-300 hover:text-white">Terms of Service</a></li>
                <li><a href="#" className="text-gray-300 hover:text-white">Privacy Policy</a></li>
                <li><a href="#" className="text-gray-300 hover:text-white">Refund Policy</a></li>
                <li><a href="#" className="text-gray-300 hover:text-white">Shipping and Delivery Policy</a></li>
                <li><a href="#" className="text-gray-300 hover:text-white">Contact Us</a></li>
              </ul>
            </div>

            <div>
              <h3 className="text-lg font-semibold mb-4">Resources</h3>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="text-gray-300 hover:text-white">Blog</a></li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-700 pt-8 text-center">
            <p className="text-gray-400 text-sm">Copyright 2025 - biodatamaker.app</p>
          </div>
        </div>
      </footer>

      {/* Modals */}
      {previewTemplate && (
        <TemplatePreview
          template={previewTemplate}
          isOpen={!!previewTemplate}
          onClose={() => setPreviewTemplate(null)}
          onSelect={handleTemplateSelect}
        />
      )}

      {selectedTemplate && (
        <PaymentModal
          template={selectedTemplate}
          isOpen={showPaymentModal}
          onClose={() => setShowPaymentModal(false)}
          onSuccess={handlePaymentSuccess}
        />
      )}
    </main>
  )
}