"use client"
import { useState, useEffect } from 'react'
import { Dialog, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Button } from '@/components/ui/button'
import { useToast } from '@/components/providers/ToastProvider'

export default function ServiceModal({ open, onOpenChange, service }: { open: boolean, onOpenChange: (o: boolean) => void, service: string }) {
  const { toast } = useToast()
  const [name, setName] = useState('Ravi Kumar')
  const [aadhaar, setAadhaar] = useState('XXXX-XXXX-1234')
  const [address, setAddress] = useState('123, MG Road, Bengaluru, Karnataka')
  const [submitting, setSubmitting] = useState(false)

  useEffect(() => {
    if (open) {
      // mock autofill from Aadhaar on open
      setName('Ravi Kumar')
      setAadhaar('XXXX-XXXX-1234')
      setAddress('123, MG Road, Bengaluru, Karnataka')
    }
  }, [open])

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogHeader>
        <DialogTitle>Apply for {service}</DialogTitle>
        <DialogDescription>Fields auto-filled from Aadhaar (mock)</DialogDescription>
      </DialogHeader>
      <div className="grid gap-3">
        <Input placeholder="Full Name" value={name} onChange={(e) => setName(e.target.value)} />
        <Input placeholder="Aadhaar" value={aadhaar} onChange={(e) => setAadhaar(e.target.value)} />
        <Textarea placeholder="Address" value={address} onChange={(e) => setAddress(e.target.value)} />
      </div>
      <DialogFooter>
        <Button variant="outline" onClick={() => onOpenChange(false)} className="rounded-xl">Cancel</Button>
        <Button disabled={submitting} onClick={async () => {
          setSubmitting(true)
          await new Promise((r) => setTimeout(r, 900))
          setSubmitting(false)
          toast({ title: 'Application submitted', description: `${service} request received` })
          onOpenChange(false)
        }} variant="government" className="rounded-xl">{submitting ? 'Submitting...' : 'Submit'}</Button>
      </DialogFooter>
    </Dialog>
  )
}
