"use client"
import { useCallback, useState } from 'react'
import { useDropzone } from 'react-dropzone'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { useToast } from '@/components/providers/ToastProvider'
import { api } from '@/lib/api'

export default function DocumentUploader() {
  const { toast } = useToast()
  const [files, setFiles] = useState<File[]>([])
  const [uploading, setUploading] = useState(false)
  const onDrop = useCallback((acceptedFiles: File[]) => {
    setFiles((prev) => [...prev, ...acceptedFiles])
    if (acceptedFiles.length) {
      toast({ title: 'Files added', description: `${acceptedFiles.length} file(s) ready to upload` })
    }
  }, [toast])

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { 'application/pdf': ['.pdf'], 'image/*': ['.png', '.jpg', '.jpeg'] }
  })

  return (
    <Card className="bg-white/80 backdrop-blur border-0 shadow-xl">
      <CardHeader>
        <CardTitle>Upload Documents</CardTitle>
        <CardDescription>PDF, JPEG, PNG supported</CardDescription>
      </CardHeader>
      <CardContent>
        <div {...getRootProps()} className={`rounded-2xl border-2 border-dashed p-8 text-center cursor-pointer transition ${isDragActive ? 'border-government-600 bg-blue-50' : 'border-gray-300'}`}>
          <input {...getInputProps()} />
          <p className="text-gray-600">Drag & drop files here, or click to select</p>
        </div>
        {files.length > 0 && (
          <ul className="mt-4 space-y-2 text-sm text-gray-700">
            {files.map((f, i) => (
              <li key={`${f.name}-${i}`} className="flex items-center justify-between">
                <span>{f.name}</span>
                <Button size="sm" variant="outline" className="rounded-lg" onClick={() => setFiles((prev) => prev.filter((_, idx) => idx !== i))}>Remove</Button>
              </li>
            ))}
          </ul>
        )}
        <div className="mt-4 flex justify-end">
          <Button
            disabled={uploading || files.length === 0}
            onClick={async () => {
              setUploading(true)
              try {
                // For demo: default type/number; extend UI later
                for (const f of files) {
                  await api.uploadDocument({ type: 'OTHER', number: '', file: f })
                }
                toast({ title: 'Upload complete', description: `${files.length} file(s) uploaded` })
                setFiles([])
              } catch (e: any) {
                toast({ title: 'Upload failed', description: e?.message || 'Please try again', variant: 'destructive' })
              } finally {
                setUploading(false)
              }
            }}
            className="rounded-xl" variant="government"
          >
            {uploading ? 'Uploading...' : 'Upload'}
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
