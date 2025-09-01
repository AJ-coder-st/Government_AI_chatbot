"use client"
import { useState } from 'react'
import { motion } from 'framer-motion'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Button } from '@/components/ui/button'

export default function LoginForm() {
  const [method, setMethod] = useState<'email' | 'phone' | 'aadhaar'>('email')

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
      <Card className="max-w-md mx-auto bg-white/70 backdrop-blur border-0 shadow-xl">
        <CardHeader>
          <CardTitle>Welcome back</CardTitle>
          <CardDescription>Sign in to access your services</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="mb-4 grid grid-cols-3 gap-2">
            {(['email','phone','aadhaar'] as const).map((m) => (
              <Button key={m} variant={method === m ? 'government' : 'outline'} onClick={() => setMethod(m)} className="rounded-xl">
                {m.charAt(0).toUpperCase() + m.slice(1)}
              </Button>
            ))}
          </div>

          {method === 'email' && (
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input id="email" type="email" placeholder="you@example.com" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <Input id="password" type="password" placeholder="••••••••" />
              </div>
              <Button className="w-full rounded-xl bg-gradient-to-r from-government-600 to-government-700">Login</Button>
            </div>
          )}

          {method === 'phone' && (
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="phone">Phone</Label>
                <Input id="phone" type="tel" placeholder="+91 98765 43210" />
              </div>
              <Button className="w-full rounded-xl bg-gradient-to-r from-government-600 to-government-700">Send OTP</Button>
              <div className="space-y-2">
                <Label htmlFor="otp">Enter OTP</Label>
                <Input id="otp" type="text" placeholder="123456" />
              </div>
              <Button className="w-full rounded-xl" variant="government">Verify & Login</Button>
            </div>
          )}

          {method === 'aadhaar' && (
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="aadhaar">Aadhaar Number</Label>
                <Input id="aadhaar" type="text" placeholder="XXXX-XXXX-XXXX" />
              </div>
              <Button className="w-full rounded-xl bg-gradient-to-r from-government-600 to-government-700">Send OTP</Button>
              <div className="space-y-2">
                <Label htmlFor="otp2">Enter OTP</Label>
                <Input id="otp2" type="text" placeholder="123456" />
              </div>
              <Button className="w-full rounded-xl" variant="government">Verify & Login</Button>
            </div>
          )}
        </CardContent>
      </Card>
    </motion.div>
  )
}
