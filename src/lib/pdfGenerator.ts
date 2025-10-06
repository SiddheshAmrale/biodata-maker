import jsPDF from 'jspdf'
import html2canvas from 'html2canvas'
import { BiodataForm, Template } from './types'

export interface PDFGenerationOptions {
  template: Template
  formData: BiodataForm
  photo?: File | string
  quality?: number
}

export class PDFGenerator {
  private doc: jsPDF
  private template: Template
  private formData: BiodataForm
  private photo?: File | string

  constructor(options: PDFGenerationOptions) {
    this.template = options.template
    this.formData = options.formData
    this.photo = options.photo
    this.doc = new jsPDF({
      orientation: 'portrait',
      unit: 'mm',
      format: 'a4'
    })
  }

  async generatePDF(): Promise<Blob> {
    try {
      // Create a temporary container for the biodata content
      const container = this.createBiodataContainer()
      document.body.appendChild(container)

      // Convert to canvas
      const canvas = await html2canvas(container, {
        scale: 2,
        useCORS: true,
        allowTaint: true,
        backgroundColor: '#ffffff'
      })

      // Remove temporary container
      document.body.removeChild(container)

      // Add canvas to PDF
      const imgData = canvas.toDataURL('image/png', 1.0)
      const imgWidth = 210 // A4 width in mm
      const pageHeight = 295 // A4 height in mm
      const imgHeight = (canvas.height * imgWidth) / canvas.width
      let heightLeft = imgHeight

      let position = 0

      // Add first page
      this.doc.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight)
      heightLeft -= pageHeight

      // Add additional pages if needed
      while (heightLeft >= 0) {
        position = heightLeft - imgHeight
        this.doc.addPage()
        this.doc.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight)
        heightLeft -= pageHeight
      }

      // Generate blob
      const pdfBlob = this.doc.output('blob')
      return pdfBlob
    } catch (error) {
      console.error('PDF generation failed:', error)
      throw new Error('Failed to generate PDF')
    }
  }

  private createBiodataContainer(): HTMLElement {
    const container = document.createElement('div')
    container.style.position = 'absolute'
    container.style.left = '-9999px'
    container.style.top = '0'
    container.style.width = '794px' // A4 width in pixels at 96 DPI
    container.style.backgroundColor = '#ffffff'
    container.style.padding = '20px'
    container.style.fontFamily = 'Arial, sans-serif'

    // Generate HTML content based on template
    container.innerHTML = this.generateTemplateHTML()

    return container
  }

  private generateTemplateHTML(): string {
    const userData = {
      name: this.formData.name || 'Your Name',
      dateOfBirth: this.formData.dateOfBirth || 'DD/MM/YYYY',
      placeOfBirth: this.formData.placeOfBirth || 'Place of Birth',
      height: this.formData.height || 'Height',
      education: this.formData.education || 'Education',
      occupation: this.formData.occupation || 'Occupation',
      complexion: this.formData.complexion || 'Complexion',
      rashi: this.formData.rashi || 'Rashi',
      fatherName: this.formData.fatherName || 'Father\'s Name',
      fatherOccupation: this.formData.fatherOccupation || 'Father\'s Occupation',
      motherName: this.formData.motherName || 'Mother\'s Name',
      contactNumber: this.formData.contactNumber || 'Contact Number',
      email: this.formData.email || 'Email Address',
      address: this.formData.address || 'Address'
    }

    // Use actual template image as background with user data overlaid
    return `
      <div class="relative" style="width: 794px; min-height: 1123px; background-image: url('${this.template.image}'); background-size: cover; background-position: center;">
        <!-- User Data Overlay - Positioned based on template design -->
        <div style="position: absolute; inset: 0;">
          <!-- Name - Positioned based on template design -->
          <div style="position: absolute; top: 80px; left: 50%; transform: translateX(-50%);">
            <div style="font-size: 24px; font-weight: bold; color: #1f2937; text-align: center;">
              ${userData.name}
            </div>
          </div>
          
          <!-- Personal Details - Positioned based on template -->
          <div style="position: absolute; top: 128px; left: 32px; right: 32px;">
            <div style="font-size: 14px;">
              <div style="display: flex; justify-content: space-between; margin-bottom: 8px;">
                <span style="font-weight: 500; color: #374151;">Name :</span>
                <span style="color: #1f2937;">${userData.name}</span>
              </div>
              <div style="display: flex; justify-content: space-between; margin-bottom: 8px;">
                <span style="font-weight: 500; color: #374151;">Date Of Birth :</span>
                <span style="color: #1f2937;">${userData.dateOfBirth}</span>
              </div>
              <div style="display: flex; justify-content: space-between; margin-bottom: 8px;">
                <span style="font-weight: 500; color: #374151;">Place Of Birth :</span>
                <span style="color: #1f2937;">${userData.placeOfBirth}</span>
              </div>
              <div style="display: flex; justify-content: space-between; margin-bottom: 8px;">
                <span style="font-weight: 500; color: #374151;">Height :</span>
                <span style="color: #1f2937;">${userData.height}</span>
              </div>
              <div style="display: flex; justify-content: space-between; margin-bottom: 8px;">
                <span style="font-weight: 500; color: #374151;">Education :</span>
                <span style="color: #1f2937;">${userData.education}</span>
              </div>
              <div style="display: flex; justify-content: space-between; margin-bottom: 8px;">
                <span style="font-weight: 500; color: #374151;">Occupation :</span>
                <span style="color: #1f2937;">${userData.occupation}</span>
              </div>
              <div style="display: flex; justify-content: space-between; margin-bottom: 8px;">
                <span style="font-weight: 500; color: #374151;">Complexion :</span>
                <span style="color: #1f2937;">${userData.complexion}</span>
              </div>
              <div style="display: flex; justify-content: space-between; margin-bottom: 8px;">
                <span style="font-weight: 500; color: #374151;">Rashi :</span>
                <span style="color: #1f2937;">${userData.rashi}</span>
              </div>
            </div>
          </div>
          
          <!-- Family Details - Positioned based on template -->
          <div style="position: absolute; top: 192px; left: 32px; right: 32px;">
            <div style="font-size: 14px;">
              <div style="display: flex; justify-content: space-between; margin-bottom: 8px;">
                <span style="font-weight: 500; color: #374151;">Father's Name :</span>
                <span style="color: #1f2937;">${userData.fatherName}</span>
              </div>
              <div style="display: flex; justify-content: space-between; margin-bottom: 8px;">
                <span style="font-weight: 500; color: #374151;">Father's Occupation :</span>
                <span style="color: #1f2937;">${userData.fatherOccupation}</span>
              </div>
              <div style="display: flex; justify-content: space-between; margin-bottom: 8px;">
                <span style="font-weight: 500; color: #374151;">Mother's Name :</span>
                <span style="color: #1f2937;">${userData.motherName}</span>
              </div>
            </div>
          </div>
          
          <!-- Contact Details - Positioned based on template -->
          <div style="position: absolute; top: 240px; left: 32px; right: 32px;">
            <div style="font-size: 14px;">
              <div style="display: flex; justify-content: space-between; margin-bottom: 8px;">
                <span style="font-weight: 500; color: #374151;">Contact Number :</span>
                <span style="color: #1f2937;">${userData.contactNumber}</span>
              </div>
              <div style="display: flex; justify-content: space-between; margin-bottom: 8px;">
                <span style="font-weight: 500; color: #374151;">Email :</span>
                <span style="color: #1f2937;">${userData.email}</span>
              </div>
              <div style="display: flex; justify-content: space-between; margin-bottom: 8px;">
                <span style="font-weight: 500; color: #374151;">Address :</span>
                <span style="color: #1f2937;">${userData.address}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    `
  }

}

export const generateBiodataPDF = async (options: PDFGenerationOptions): Promise<Blob> => {
  const generator = new PDFGenerator(options)
  return await generator.generatePDF()
}

export const downloadPDF = (blob: Blob, filename: string = 'biodata.pdf') => {
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = filename
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
  URL.revokeObjectURL(url)
}
