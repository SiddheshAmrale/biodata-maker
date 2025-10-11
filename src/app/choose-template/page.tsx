'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import TemplateGallery from '@/components/TemplateGallery'
import { useBiodataStore } from '@/lib/store'
import { Template } from '@/lib/types'
import { Button } from '@/components/ui/button'

export default function ChooseTemplatePage() {
	const router = useRouter()
	const { setSelectedTemplate, setCurrentStep } = useBiodataStore()
	const [previewTemplate, setPreviewTemplate] = useState<Template | null>(null)
	const [highlightedId, setHighlightedId] = useState<string | undefined>(undefined)

	const handleTemplateSelect = (template: Template) => {
		setSelectedTemplate(template)
		setCurrentStep(3)
		router.push('/checkout')
	}

	return (
		<main className="min-h-screen bg-white">
			<div className="container mx-auto px-4 py-6">
				<div className="flex items-center justify-between mb-6">
					<h1 className="text-2xl font-semibold text-gray-800">Select a Template</h1>
					<Button variant="outline" onClick={() => router.push('/')}>Back</Button>
				</div>

				{/* Two-column layout: left preview (with your entered data), right template selection */}
				<div className="grid lg:grid-cols-2 gap-6">
					{/* Left: live preview overlayed on the template */}
					<div className="bg-white rounded-lg shadow-lg overflow-hidden">
						<div className="bg-gray-50 px-4 py-3 border-b">
							<h3 className="text-lg font-semibold text-gray-800">Preview</h3>
						</div>
						<div className="p-4">
							<div className="relative max-w-md mx-auto rounded-lg overflow-hidden border" style={{ minHeight: '600px' }}>
								<img src={(previewTemplate?.image) || '/template-images/template1.png'} alt="Template Preview" className="w-full h-full object-cover" style={{ minHeight: '600px' }} />
								<div className="absolute inset-0">
									{/* Personal Details */}
									<div className="absolute top-32 left-8 right-8">
                                    <div className="inline-block bg-red-600 text-white text-xs font-bold py-1.5 px-3 mb-2 rounded">PERSONAL DETAILS</div>
                                       <div className="space-y-1 text-[11px]">
											<div className="flex justify-between items-center">
												<span className="font-bold text-gray-800 w-36 whitespace-nowrap">Name :</span>
												<span className="text-gray-800 flex-1 ml-3">{useBiodataStore.getState().formData.name || 'Your Name'}</span>
											</div>
											<div className="flex justify-between items-center">
												<span className="font-bold text-gray-800 w-36 whitespace-nowrap">Date Of Birth :</span>
												<span className="text-gray-800 flex-1 ml-3">{useBiodataStore.getState().formData.dateOfBirth || 'DD/MM/YYYY'}</span>
											</div>
										</div>
									</div>

									{/* Family Details */}
									<div className="absolute top-52 left-8 right-8">
                                    <div className="inline-block bg-red-600 text-white text-xs font-bold py-1.5 px-3 mb-2 rounded">FAMILY DETAILS</div>
                                        <div className="space-y-1 text-[11px]">
											<div className="flex justify-between items-center">
												<span className="font-bold text-gray-800 w-36 whitespace-nowrap">Time Of Birth :</span>
												<span className="text-gray-800 flex-1 ml-3">{useBiodataStore.getState().formData.timeOfBirth || 'Time of Birth'}</span>
											</div>
											<div className="flex justify-between items-center">
												<span className="font-bold text-gray-800 w-36 whitespace-nowrap">Father's Name :</span>
												<span className="text-gray-800 flex-1 ml-3">{useBiodataStore.getState().formData.fatherName || "Father's Name"}</span>
											</div>
											<div className="flex justify-between items-center">
												<span className="font-bold text-gray-800 w-36 whitespace-nowrap">Rashi :</span>
												<span className="text-gray-800 flex-1 ml-3">{useBiodataStore.getState().formData.rashi || 'Rashi'}</span>
											</div>
											<div className="flex justify-between items-center">
												<span className="font-bold text-gray-800 w-36 whitespace-nowrap">Father's Occupation :</span>
												<span className="text-gray-800 flex-1 ml-3">{useBiodataStore.getState().formData.fatherOccupation || "Father's Occupation"}</span>
											</div>
										</div>
									</div>

									{/* Contact Details */}
                                    <div className="absolute top-[29rem] left-8 right-8">
										<div className="inline-block bg-red-600 text-white text-xs font-bold py-1.5 px-3 mb-2 rounded">CONTACT DETAILS</div>
                                        <div className="space-y-1 text-[11px]">
											<div className="flex justify-between items-center">
												<span className="font-bold text-gray-800 w-36 whitespace-nowrap">Mother's Name :</span>
												<span className="text-gray-800 flex-1 ml-3">{useBiodataStore.getState().formData.motherName || "Mother's Name"}</span>
											</div>
											<div className="flex justify-between items-center">
												<span className="font-bold text-gray-800 w-36 whitespace-nowrap">Contact Person :</span>
												<span className="text-gray-800 flex-1 ml-3">{useBiodataStore.getState().formData.contactPerson || 'Contact Person'}</span>
											</div>
											<div className="flex justify-between items-center">
												<span className="font-bold text-gray-800 w-36 whitespace-nowrap">Contact Number :</span>
												<span className="text-gray-800 flex-1 ml-3">{useBiodataStore.getState().formData.contactNumber || 'Contact Number'}</span>
											</div>
										</div>
									</div>
								</div>
							</div>
						</div>
					</div>

					{/* Right: templates */}
					<div className="bg-white rounded-lg shadow-lg overflow-hidden">
						<div className="bg-gray-50 px-4 py-3 border-b flex justify-between items-center">
							<h3 className="text-lg font-semibold text-gray-800">Select Template</h3>
						</div>
						<div className="p-4">
							<TemplateGallery onTemplateSelect={handleTemplateSelect} onPreview={setPreviewTemplate} highlightedId={highlightedId} onHighlightChange={setHighlightedId} />
						</div>
					</div>
				</div>


			</div>
		</main>
	)
}


