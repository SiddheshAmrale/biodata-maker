'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import TemplateGallery from '@/components/TemplateGallery'
import TemplatePreview from '@/components/TemplatePreview'
import { useBiodataStore } from '@/lib/store'
import { Template } from '@/lib/types'
import { Button } from '@/components/ui/button'

export default function ChooseTemplatePage() {
	const router = useRouter()
	const { setSelectedTemplate, setCurrentStep } = useBiodataStore()
	const [previewTemplate, setPreviewTemplate] = useState<Template | null>(null)

	const handleTemplateSelect = (template: Template) => {
		setSelectedTemplate(template)
		setCurrentStep(3)
		router.push('/')
	}

	return (
		<main className="min-h-screen bg-white">
			<div className="container mx-auto px-4 py-6">
				<div className="flex items-center justify-between mb-6">
					<h1 className="text-2xl font-semibold text-gray-800">Select a Template</h1>
					<Button variant="outline" onClick={() => router.push('/')}>Back</Button>
				</div>
				<div className="bg-white rounded-lg shadow-lg p-4">
					<TemplateGallery onTemplateSelect={handleTemplateSelect} onPreview={setPreviewTemplate} />
				</div>
			</div>

			{previewTemplate && (
				<TemplatePreview
					template={previewTemplate}
					isOpen={!!previewTemplate}
					onClose={() => setPreviewTemplate(null)}
					onSelect={handleTemplateSelect}
				/>
			)}
		</main>
	)
}


