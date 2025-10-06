'use client'

import { useCallback, useState } from 'react'
import { useDropzone } from 'react-dropzone'
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Upload, X, Image as ImageIcon } from 'lucide-react'
import { useBiodataStore } from '@/lib/store'

interface PhotoUploadProps {
  className?: string
}

export default function PhotoUpload({ className }: PhotoUploadProps) {
  const { photo, setPhoto } = useBiodataStore()
  const [preview, setPreview] = useState<string | null>(null)

  const onDrop = useCallback((acceptedFiles: File[]) => {
    const file = acceptedFiles[0]
    if (file) {
      setPhoto(file)
      
      // Create preview
      const reader = new FileReader()
      reader.onload = () => {
        setPreview(reader.result as string)
      }
      reader.readAsDataURL(file)
    }
  }, [setPhoto])

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'image/*': ['.jpeg', '.jpg', '.png', '.gif', '.bmp', '.webp']
    },
    maxSize: 20 * 1024 * 1024, // 20MB
    multiple: false
  })

  const removePhoto = () => {
    setPhoto(null)
    setPreview(null)
  }

  return (
    <Card className={className}>
      <CardContent className="p-6">
        <div className="text-center">
          <h3 className="text-lg font-semibold mb-4">Profile Photo</h3>
          
          {preview ? (
            <div className="space-y-4">
              <div className="relative inline-block">
                <img
                  src={preview}
                  alt="Profile preview"
                  className="w-32 h-32 object-cover rounded-lg border-2 border-gray-200"
                />
                <Button
                  variant="destructive"
                  size="sm"
                  className="absolute -top-2 -right-2 w-6 h-6 rounded-full p-0"
                  onClick={removePhoto}
                >
                  <X className="w-3 h-3" />
                </Button>
              </div>
              <div className="text-sm text-gray-600">
                <p>Photo uploaded successfully</p>
                <p>Max size: 20MB</p>
              </div>
            </div>
          ) : (
            <div
              {...getRootProps()}
              className={`border-2 border-dashed rounded-lg p-8 cursor-pointer transition-colors ${
                isDragActive 
                  ? 'border-blue-400 bg-blue-50' 
                  : 'border-gray-300 hover:border-gray-400'
              }`}
            >
              <input {...getInputProps()} />
              <div className="space-y-4">
                <div className="mx-auto w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center">
                  {isDragActive ? (
                    <Upload className="w-6 h-6 text-blue-500" />
                  ) : (
                    <ImageIcon className="w-6 h-6 text-gray-400" />
                  )}
                </div>
                <div>
                  <p className="text-gray-600 mb-2">
                    {isDragActive 
                      ? 'Drop your photo here' 
                      : 'Click here to add your photo'
                    }
                  </p>
                  <p className="text-sm text-gray-400">
                    Up to 20MB in size
                  </p>
                  <p className="text-xs text-gray-400 mt-1">
                    Supported formats: JPG, PNG, GIF, BMP, WebP
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
