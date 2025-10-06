'use client'

import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ChevronDown, ChevronUp } from 'lucide-react'

interface FAQItem {
  question: string
  answer: string
}

const faqData: FAQItem[] = [
  {
    question: "Do I need design skills to create a good-looking marriage biodata?",
    answer: "No design skills are required to create a biodata. Simply enter your details, choose a template, and your beautiful marriage biodata will be ready to download in PDF format."
  },
  {
    question: "Is it possible to include a profile photo in the biodata?",
    answer: "Certainly! You can include your profile photo on the first page of your biodata. However, please note that currently, you can only add one photo."
  },
  {
    question: "Do i need to sign up/register in order to create a biodata?",
    answer: "No, signing up/registration is not required to create your biodata. Simply enter your details, select your preferred template, and your marriage biodata will be ready to download."
  },
  {
    question: "What format will I get my biodata in?",
    answer: "We'll provide your marriage biodata as a high-quality PDF, which you can easily download. This format ensures your biodata looks professional and clear, whether you're viewing it on screen or printing it out."
  },
  {
    question: "Is it possible to modify the biodata once it is downloaded?",
    answer: "No, it is not possible to modify the existing biodata as of now. As we are not storing any information at our end, editing is not possible. You have to again enter the details and download the biodata if you want to modify anything after downloading"
  },
  {
    question: "Is it possible to include custom fields or custom data in my marriage biodata?",
    answer: "Yes, with our biodata builder, you have the flexibility to personalise your information according to your preferences. Whether you need to add new fields or modify existing ones, our tool makes it easy for you to tailor your wedding biodata to your unique needs."
  },
  {
    question: "Do you have templates for different communities?",
    answer: "Yes, we do! We offer a wide range of marriage biodata templates designed to suit various communities, including Hindu, Muslim, Sikh, Christian, and many more. We also have generic templates available that can be used across all communities if you prefer."
  },
  {
    question: "Can I create my biodata in my native language?",
    answer: "Absolutely! Our platform is designed to support multiple languages. You can create your marriage biodata in Hindi, English, Marathi, Gujarati, and many other languages. We believe you should be able to express yourself in the language you're most comfortable with."
  },
  {
    question: "How and where can i reach out to you for any queries/feedback?",
    answer: "We value your feedback and would be delighted to hear from you. You can easily get in touch with us by dropping a mail at support@biodatamaker.app."
  },
  {
    question: "What makes biodatamaker.app the best tool to create marriage biodata?",
    answer: "We're not just another biodata maker, we're the most trusted platform in this space. We've been helping people create beautiful marriage biodata for over 3 years now, and honestly, it's something we're really proud of. Here's what sets us apart: Professionally Designed Templates, Beautiful intuitive platform, Highest-rated platform, Super easy to use."
  }
]

export default function FAQ() {
  const [openItems, setOpenItems] = useState<Set<number>>(new Set())

  const toggleItem = (index: number) => {
    const newOpenItems = new Set(openItems)
    if (newOpenItems.has(index)) {
      newOpenItems.delete(index)
    } else {
      newOpenItems.add(index)
    }
    setOpenItems(newOpenItems)
  }

  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-800 mb-6">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="space-y-4">
            {faqData.map((item, index) => (
              <Card key={index} className="border border-gray-200">
                <CardHeader 
                  className="cursor-pointer hover:bg-gray-50 transition-colors"
                  onClick={() => toggleItem(index)}
                >
                  <CardTitle className="flex justify-between items-center text-lg">
                    <span>{item.question}</span>
                    {openItems.has(index) ? (
                      <ChevronUp className="w-5 h-5 text-gray-500" />
                    ) : (
                      <ChevronDown className="w-5 h-5 text-gray-500" />
                    )}
                  </CardTitle>
                </CardHeader>
                {openItems.has(index) && (
                  <CardContent className="pt-0">
                    <p className="text-gray-600 leading-relaxed">{item.answer}</p>
                  </CardContent>
                )}
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
