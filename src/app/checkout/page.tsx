'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import PaymentModal from '@/components/PaymentModal'
import { useBiodataStore } from '@/lib/store'
import type { BiodataForm, Template } from '@/lib/types'
import { generateBiodataPDF, downloadPDF } from '@/lib/pdfGenerator'

export default function CheckoutPage() {
	const router = useRouter()
	const { selectedTemplate, setCurrentStep } = useBiodataStore()
	const [showPaymentModal, setShowPaymentModal] = useState(false)

	useEffect(() => {
		if (!selectedTemplate) {
			router.replace('/choose-template')
		}
	}, [selectedTemplate, router])

	const handlePaymentSuccess = async () => {
		setShowPaymentModal(false)
		setCurrentStep(4)
		if (selectedTemplate) {
			try {
				const { formData, photo } = useBiodataStore.getState()
				const pdfBlob = await generateBiodataPDF({
					template: selectedTemplate,
					formData: formData as BiodataForm,
					photo: photo || undefined,
				})
				const filename = `${formData.name || 'biodata'}_${selectedTemplate.name.toLowerCase().replace(/\s+/g, '_')}.pdf`
				downloadPDF(pdfBlob, filename)
				alert(`Payment successful! Your ${selectedTemplate.name} biodata has been generated and downloaded.`)
			} catch (error) {
				console.error('PDF generation failed:', error)
				alert('Payment successful! However, PDF generation failed. Please contact support.')
			}
		}
	}

	if (!selectedTemplate) return null

	return (
		<main className="min-h-screen bg-white">
			<div className="container mx-auto px-4 py-8 max-w-3xl">
				<div className="flex items-center justify-between mb-6">
					<h1 className="text-2xl font-semibold text-gray-800">Checkout</h1>
					<Button variant="outline" onClick={() => router.push('/choose-template')}>Back to Templates</Button>
				</div>
				<Card>
					<CardHeader>
						<CardTitle className="text-xl">{selectedTemplate.name}</CardTitle>
					</CardHeader>
					<CardContent className="space-y-4">
						<div className="flex justify-between items-start">
							<div className="text-gray-600">{selectedTemplate.description}</div>
							<div className="text-right">
								<div className="text-2xl font-bold text-green-600">{selectedTemplate.isPremium ? `₹${selectedTemplate.price}` : 'Free'}</div>
								<div className="text-xs text-gray-500">{selectedTemplate.isPremium ? 'Premium Template' : 'Free Template'}</div>
							</div>
						</div>

						<div className="flex gap-4">
							<Button variant="outline" onClick={() => router.push('/choose-template')}>Back</Button>
							<Button onClick={() => setShowPaymentModal(true)}>Proceed to Payment</Button>
						</div>
					</CardContent>
				</Card>
			</div>

			{showPaymentModal && (
				<PaymentModal
					template={selectedTemplate as Template}
					isOpen={showPaymentModal}
					onClose={() => setShowPaymentModal(false)}
					onSuccess={handlePaymentSuccess}
				/>
			)}
		</main>
	)
}


