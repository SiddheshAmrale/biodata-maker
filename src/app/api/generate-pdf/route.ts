import { NextRequest, NextResponse } from 'next/server'
import { BiodataForm, Template } from '@/lib/types'
import { generateBiodataPDF } from '@/lib/pdfGenerator'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { template, formData, photo } = body as {
      template: Template
      formData: BiodataForm
      photo?: string
    }

    // Validate required fields
    if (!template || !formData) {
      return NextResponse.json(
        { error: 'Template and form data are required' },
        { status: 400 }
      )
    }

    // Generate PDF
    const pdfBlob = await generateBiodataPDF({
      template,
      formData,
      photo
    })

    // Convert blob to buffer
    const buffer = await pdfBlob.arrayBuffer()
    const pdfBuffer = Buffer.from(buffer)

    // Return PDF as response
    return new NextResponse(pdfBuffer, {
      status: 200,
      headers: {
        'Content-Type': 'application/pdf',
        'Content-Disposition': `attachment; filename="${formData.name || 'biodata'}_${template.name.toLowerCase().replace(/\s+/g, '_')}.pdf"`,
        'Content-Length': pdfBuffer.length.toString(),
      },
    })
  } catch (error) {
    console.error('PDF generation error:', error)
    return NextResponse.json(
      { error: 'Failed to generate PDF' },
      { status: 500 }
    )
  }
}
