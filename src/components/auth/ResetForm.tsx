"use client"
import { motion } from 'framer-motion'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Button } from '@/components/ui/button'

export default function ResetForm() {
  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
      <Card className="max-w-md mx-auto bg-white/70 backdrop-blur border-0 shadow-xl">
        <CardHeader>
          <CardTitle>Reset Password</CardTitle>
          <CardDescription>Receive a reset link or OTP</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="emailOrPhone">Email or Phone</Label>
            <Input id="emailOrPhone" placeholder="you@example.com / +91 98765 43210" />
          </div>
          <Button className="w-full rounded-xl" variant="government">Send Reset Link</Button>
        </CardContent>
      </Card>
    </motion.div>
  )
}
