// QR Code generation utility
export interface QRCodeOptions {
  text: string
  size?: number
  color?: string
  backgroundColor?: string
}

export const generateQRCode = async (options: QRCodeOptions): Promise<string> => {
  const { text, size = 200, color = '#000000', backgroundColor = '#ffffff' } = options
  
  try {
    // In a real implementation, you would use a QR code library like 'qrcode'
    // For now, we'll create a simple placeholder
    const canvas = document.createElement('canvas')
    canvas.width = size
    canvas.height = size
    const ctx = canvas.getContext('2d')
    
    if (!ctx) throw new Error('Could not get canvas context')
    
    // Draw background
    ctx.fillStyle = backgroundColor
    ctx.fillRect(0, 0, size, size)
    
    // Draw a simple QR-like pattern (placeholder)
    ctx.fillStyle = color
    const cellSize = size / 25
    
    // Draw corner squares
    ctx.fillRect(0, 0, cellSize * 7, cellSize * 7)
    ctx.fillRect(size - cellSize * 7, 0, cellSize * 7, cellSize * 7)
    ctx.fillRect(0, size - cellSize * 7, cellSize * 7, cellSize * 7)
    
    // Draw inner squares
    ctx.fillStyle = backgroundColor
    ctx.fillRect(cellSize, cellSize, cellSize * 5, cellSize * 5)
    ctx.fillRect(size - cellSize * 6, cellSize, cellSize * 5, cellSize * 5)
    ctx.fillRect(cellSize, size - cellSize * 6, cellSize * 5, cellSize * 5)
    
    // Draw center squares
    ctx.fillStyle = color
    ctx.fillRect(cellSize * 2, cellSize * 2, cellSize * 3, cellSize * 3)
    ctx.fillRect(size - cellSize * 5, cellSize * 2, cellSize * 3, cellSize * 3)
    ctx.fillRect(cellSize * 2, size - cellSize * 5, cellSize * 3, cellSize * 3)
    
    // Draw some random pattern in the middle
    ctx.fillStyle = color
    for (let i = 0; i < 10; i++) {
      const x = Math.random() * (size - cellSize * 14) + cellSize * 7
      const y = Math.random() * (size - cellSize * 14) + cellSize * 7
      ctx.fillRect(x, y, cellSize, cellSize)
    }
    
    return canvas.toDataURL('image/png')
  } catch (error) {
    console.error('QR Code generation failed:', error)
    throw new Error('Failed to generate QR code')
  }
}

export const addQRCodeToBiodata = (qrCodeDataUrl: string, container: HTMLElement) => {
  const qrCodeImg = document.createElement('img')
  qrCodeImg.src = qrCodeDataUrl
  qrCodeImg.style.width = '60px'
  qrCodeImg.style.height = '60px'
  qrCodeImg.style.position = 'absolute'
  qrCodeImg.style.bottom = '20px'
  qrCodeImg.style.right = '20px'
  qrCodeImg.style.border = '1px solid #ccc'
  qrCodeImg.style.borderRadius = '4px'
  
  container.appendChild(qrCodeImg)
}
