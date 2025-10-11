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
			<div className="container mx-auto px-4 py-4 h-screen overflow-hidden flex flex-col">
				<div className="flex items-center justify-between mb-6">
					<h1 className="text-2xl font-semibold text-gray-800">Select a Template</h1>
					<Button variant="outline" onClick={() => router.push('/')}>Back</Button>
				</div>

				{/* Two-column layout: left preview (with your entered data), right template selection */}
				<div className="grid lg:grid-cols-2 gap-6 flex-1 overflow-hidden">
					{/* Left: live preview overlayed on the template */}
					<div className="bg-white rounded-lg shadow-lg overflow-hidden h-full flex flex-col">
						<div className="bg-gray-50 px-4 py-3 border-b">
							<h3 className="text-lg font-semibold text-gray-800">Preview</h3>
						</div>
						<div className="p-4 flex-1 overflow-hidden">
                            <div
                                className="relative mx-auto rounded-lg overflow-hidden border h-full"
                                style={{
                                    backgroundImage: `url(${(previewTemplate?.image) || '/template-images/template1.png'})`,
                                    backgroundSize: 'contain',
                                    backgroundRepeat: 'no-repeat',
                                    backgroundPosition: 'center'
                                }}
                            >
                                <div className="absolute inset-0 pt-32 pb-12">
                                    <div className="h-full w-full pl-20 sm:pl-24 md:pl-28 lg:pl-32 pr-8 sm:pr-10 md:pr-12 lg:pr-14">
                                    {/* Personal Details */}
                                    <div className="mb-2">
                                        <div className="inline-block bg-red-600 text-white text-[10px] font-bold py-[2px] px-2 mb-1.5 rounded">PERSONAL DETAILS</div>
                                        <div className="space-y-0.5 text-[9px]">
                                            <div className="flex justify-between items-center">
                                                <span className="font-bold text-gray-800 w-32 whitespace-nowrap">Name :</span>
                                                <span className="text-gray-800 flex-1 ml-2">{useBiodataStore.getState().formData.name || 'Your Name'}</span>
                                            </div>
                                            <div className="flex justify-between items-center">
                                                <span className="font-bold text-gray-800 w-32 whitespace-nowrap">Date Of Birth :</span>
                                                <span className="text-gray-800 flex-1 ml-2">{useBiodataStore.getState().formData.dateOfBirth || 'DD/MM/YYYY'}</span>
                                            </div>
                                            <div className="flex justify-between items-center">
                                                <span className="font-bold text-gray-800 w-32 whitespace-nowrap">Place Of Birth :</span>
                                                <span className="text-gray-800 flex-1 ml-2">{useBiodataStore.getState().formData.placeOfBirth || 'Place of Birth'}</span>
                                            </div>
                                            <div className="flex justify-between items-center">
                                                <span className="font-bold text-gray-800 w-32 whitespace-nowrap">Height :</span>
                                                <span className="text-gray-800 flex-1 ml-2">{useBiodataStore.getState().formData.height || 'Height'}</span>
                                            </div>
                                            <div className="flex justify-between items-center">
                                                <span className="font-bold text-gray-800 w-32 whitespace-nowrap">Education :</span>
                                                <span className="text-gray-800 flex-1 ml-2">{useBiodataStore.getState().formData.education || 'Education'}</span>
                                            </div>
                                            <div className="flex justify-between items-center">
                                                <span className="font-bold text-gray-800 w-32 whitespace-nowrap">Occupation :</span>
                                                <span className="text-gray-800 flex-1 ml-2">{useBiodataStore.getState().formData.occupation || 'Occupation'}</span>
                                            </div>
                                            <div className="flex justify-between items-center">
                                                <span className="font-bold text-gray-800 w-32 whitespace-nowrap">Complexion :</span>
                                                <span className="text-gray-800 flex-1 ml-2">{useBiodataStore.getState().formData.complexion || 'Complexion'}</span>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Family Details */}
                                    <div className="mb-2">
                                        <div className="inline-block bg-red-600 text-white text-[10px] font-bold py-[2px] px-2 mb-1.5 rounded">FAMILY DETAILS</div>
                                        <div className="space-y-0.5 text-[9px]">
                                            <div className="flex justify-between items-center">
                                                <span className="font-bold text-gray-800 w-32 whitespace-nowrap">Time Of Birth :</span>
                                                <span className="text-gray-800 flex-1 ml-2">{useBiodataStore.getState().formData.timeOfBirth || 'Time of Birth'}</span>
                                            </div>
                                            <div className="flex justify-between items-center">
                                                <span className="font-bold text-gray-800 w-32 whitespace-nowrap">Father's Name :</span>
                                                <span className="text-gray-800 flex-1 ml-2">{useBiodataStore.getState().formData.fatherName || "Father's Name"}</span>
                                            </div>
                                            <div className="flex justify-between items-center">
                                                <span className="font-bold text-gray-800 w-32 whitespace-nowrap">Rashi :</span>
                                                <span className="text-gray-800 flex-1 ml-2">{useBiodataStore.getState().formData.rashi || 'Rashi'}</span>
                                            </div>
                                            <div className="flex justify-between items-center">
                                                <span className="font-bold text-gray-800 w-32 whitespace-nowrap">Nakshatra :</span>
                                                <span className="text-gray-800 flex-1 ml-2">{useBiodataStore.getState().formData.nakshatra || 'Nakshatra'}</span>
                                            </div>
                                            <div className="flex justify-between items-center">
                                                <span className="font-bold text-gray-800 w-32 whitespace-nowrap">Gotra :</span>
                                                <span className="text-gray-800 flex-1 ml-2">{useBiodataStore.getState().formData.gotra || 'Gotra'}</span>
                                            </div>
                                            <div className="flex justify-between items-center">
                                                <span className="font-bold text-gray-800 w-32 whitespace-nowrap">Father's Occupation :</span>
                                                <span className="text-gray-800 flex-1 ml-2">{useBiodataStore.getState().formData.fatherOccupation || "Father's Occupation"}</span>
                                            </div>
                                            <div className="flex justify-between items-center">
                                                <span className="font-bold text-gray-800 w-32 whitespace-nowrap">Mother's Occupation :</span>
                                                <span className="text-gray-800 flex-1 ml-2">{useBiodataStore.getState().formData.motherOccupation || "Mother's Occupation"}</span>
                                            </div>
                                            <div className="flex justify-between items-center">
                                                <span className="font-bold text-gray-800 w-32 whitespace-nowrap">Siblings :</span>
                                                <span className="text-gray-800 flex-1 ml-2">{useBiodataStore.getState().formData.siblings || 'Siblings'}</span>
                                            </div>
                                            <div className="flex justify-between items-center">
                                                <span className="font-bold text-gray-800 w-32 whitespace-nowrap">Family Type :</span>
                                                <span className="text-gray-800 flex-1 ml-2">{useBiodataStore.getState().formData.familyType || 'Family Type'}</span>
                                            </div>
                                            <div className="flex justify-between items-center">
                                                <span className="font-bold text-gray-800 w-32 whitespace-nowrap">Family Income :</span>
                                                <span className="text-gray-800 flex-1 ml-2">{useBiodataStore.getState().formData.familyIncome || 'Family Income'}</span>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Contact Details */}
                                    <div className="mb-2">
                                        <div className="inline-block bg-red-600 text-white text-[10px] font-bold py-[2px] px-2 mb-1.5 rounded">CONTACT DETAILS</div>
                                        <div className="space-y-0.5 text-[9px]">
                                            <div className="flex justify-between items-center">
                                                <span className="font-bold text-gray-800 w-32 whitespace-nowrap">Mother's Name :</span>
                                                <span className="text-gray-800 flex-1 ml-2">{useBiodataStore.getState().formData.motherName || "Mother's Name"}</span>
                                            </div>
                                            <div className="flex justify-between items-center">
                                                <span className="font-bold text-gray-800 w-32 whitespace-nowrap">Contact Person :</span>
                                                <span className="text-gray-800 flex-1 ml-2">{useBiodataStore.getState().formData.contactPerson || 'Contact Person'}</span>
                                            </div>
                                            <div className="flex justify-between items-center">
                                                <span className="font-bold text-gray-800 w-32 whitespace-nowrap">Contact Number :</span>
                                                <span className="text-gray-800 flex-1 ml-2">{useBiodataStore.getState().formData.contactNumber || 'Contact Number'}</span>
                                            </div>
                                            <div className="flex justify-between items-center">
                                                <span className="font-bold text-gray-800 w-32 whitespace-nowrap">Email :</span>
                                                <span className="text-gray-800 flex-1 ml-2">{useBiodataStore.getState().formData.email || 'Email Address'}</span>
                                            </div>
                                            <div className="flex justify-between items-center">
                                                <span className="font-bold text-gray-800 w-32 whitespace-nowrap">Address :</span>
                                                <span className="text-gray-800 flex-1 ml-2">{useBiodataStore.getState().formData.address || 'Address'}</span>
                                            </div>
                                            <div className="flex justify-between items-center">
                                                <span className="font-bold text-gray-800 w-32 whitespace-nowrap">Languages :</span>
                                                <span className="text-gray-800 flex-1 ml-2">{useBiodataStore.getState().formData.languages || 'Languages'}</span>
                                            </div>
                                            <div className="flex justify-between items-center">
                                                <span className="font-bold text-gray-800 w-32 whitespace-nowrap">Hobbies :</span>
                                                <span className="text-gray-800 flex-1 ml-2">{useBiodataStore.getState().formData.hobbies || 'Hobbies'}</span>
                                            </div>
                                        </div>
                                    </div>
                                    </div>
                                </div>
                            </div>
						</div>
					</div>

					{/* Right: templates */}
					<div className="bg-white rounded-lg shadow-lg overflow-hidden h-full flex flex-col">
						<div className="bg-gray-50 px-4 py-3 border-b flex justify-between items-center">
							<h3 className="text-lg font-semibold text-gray-800">Select Template</h3>
						</div>
						<div className="p-4 flex-1 overflow-y-auto">
							<TemplateGallery onTemplateSelect={handleTemplateSelect} onPreview={setPreviewTemplate} highlightedId={highlightedId} onHighlightChange={setHighlightedId} />
						</div>
					</div>
				</div>


			</div>
		</main>
	)
}


