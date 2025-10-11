'use client'

import { useState } from 'react'
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { X, CreditCard, Smartphone, Building2, CheckCircle } from 'lucide-react'
import type { Template } from '@/lib/types'
import { useBiodataStore } from '@/lib/store'

interface PaymentModalProps {
  template: Template
  isOpen: boolean
  onClose: () => void
  onSuccess: () => void
}

export default function PaymentModal({ template, isOpen, onClose, onSuccess }: PaymentModalProps) {
  const [isProcessing, setIsProcessing] = useState(false)
  const [paymentMethod, setPaymentMethod] = useState<string>('')
  const { formData } = useBiodataStore()

  if (!isOpen) return null

  const handlePayment = async (method: string) => {
    setIsProcessing(true)
    setPaymentMethod(method)
    
    try {
      // Simulate payment processing
      await new Promise(resolve => setTimeout(resolve, 2000))
      
      // In a real implementation, you would integrate with Razorpay here
      // const razorpay = new Razorpay({
      //   key: process.env.NEXT_PUBLIC_RAZORPAY_KEY,
      //   amount: template.price * 100, // Convert to paise
      //   currency: 'INR',
      //   name: 'Biodata Maker',
      //   description: `${template.name} Template`,
      //   order_id: 'order_id_from_backend',
      //   handler: function (response) {
      //     // Handle success
      //     onSuccess()
      //   },
      //   prefill: {
      //     name: formData.name,
      //     email: formData.email,
      //     contact: formData.contactNumber
      //   }
      // })
      
      // For demo purposes, simulate success
      setTimeout(() => {
        setIsProcessing(false)
        onSuccess()
      }, 2000)
      
    } catch (error) {
      console.error('Payment failed:', error)
      setIsProcessing(false)
    }
  }

  const paymentMethods = [
    {
      id: 'upi',
      name: 'UPI',
      icon: <Smartphone className="w-5 h-5" />,
      description: 'Pay using UPI apps like PhonePe, Google Pay, Paytm',
      color: 'bg-blue-600 hover:bg-blue-700'
    },
    {
      id: 'card',
      name: 'Credit/Debit Card',
      icon: <CreditCard className="w-5 h-5" />,
      description: 'Pay using your credit or debit card',
      color: 'bg-green-600 hover:bg-green-700'
    },
    {
      id: 'netbanking',
      name: 'Net Banking',
      icon: <Building2 className="w-5 h-5" />,
      description: 'Pay using your bank account',
      color: 'bg-purple-600 hover:bg-purple-700'
    }
  ]

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg max-w-md w-full">
        <div className="p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-gray-800">Complete Payment</h2>
            <Button variant="outline" size="sm" onClick={onClose}>
              <X className="w-4 h-4" />
            </Button>
          </div>

          {/* Template Info */}
          <div className="mb-6">
            <Card>
              <CardContent className="p-4">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-semibold">{template.name}</h3>
                    <p className="text-gray-600 text-sm">{template.description}</p>
                    <div className="flex gap-2 mt-2">
                      {template.tags.slice(0, 2).map((tag) => (
                        <Badge key={tag} variant="outline" className="text-xs">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-bold text-green-600">
                      {template.isPremium ? `₹${template.price}` : 'Free'}
                    </div>
                    <div className="text-xs text-gray-500">
                      {template.isPremium ? 'Premium Template' : 'Free Template'}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Payment Methods */}
          <div className="space-y-3 mb-6">
            <h3 className="font-semibold text-gray-800">Choose Payment Method</h3>
            {paymentMethods.map((method) => (
              <Button
                key={method.id}
                onClick={() => handlePayment(method.id)}
                disabled={isProcessing}
                className={`w-full justify-start ${method.color} text-white`}
              >
                {method.icon}
                <div className="ml-3 text-left">
                  <div className="font-medium">{method.name}</div>
                  <div className="text-xs opacity-90">{method.description}</div>
                </div>
              </Button>
            ))}
          </div>

          {/* Processing State */}
          {isProcessing && (
            <div className="text-center py-4">
              <div className="inline-flex items-center gap-2 text-blue-600">
                <div className="w-4 h-4 border-2 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
                <span>Processing payment...</span>
              </div>
              <p className="text-sm text-gray-600 mt-2">
                Please don't close this window
              </p>
            </div>
          )}

          {/* Security Notice */}
          <div className="text-center">
            <div className="flex items-center justify-center gap-2 text-sm text-gray-500 mb-2">
              <CheckCircle className="w-4 h-4 text-green-500" />
              <span>Secure payment powered by Razorpay</span>
            </div>
            <p className="text-xs text-gray-400">
              Your biodata will be generated instantly after payment
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
