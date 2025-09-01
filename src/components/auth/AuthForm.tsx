"use client"
import { useState } from 'react'
import { motion } from 'framer-motion'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Button } from '@/components/ui/button'
import { useAuth } from '@/components/providers/AuthProvider'
import { useToast } from '@/components/providers/ToastProvider'

export type AuthVariant = 'login' | 'signup' | 'reset'

export default function AuthForm({ variant }: { variant: AuthVariant }) {
  const { login, signup, reset, loading } = useAuth()
  const { toast } = useToast()
  const [method, setMethod] = useState<'email' | 'phone' | 'aadhaar'>(variant === 'login' ? 'email' : 'email')
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    otp: '',
    aadhaar: '',
    emailOrPhone: ''
  })

  const setField = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement>) => setForm((f) => ({ ...f, [k]: e.target.value }))

  const onLogin = async () => {
    try {
      await login({ email: form.email, password: form.password, phone: form.phone, otp: form.otp, aadhaar: form.aadhaar })
      toast({ title: 'Signed in', description: 'Welcome back!' })
    } catch {
      toast({ title: 'Login failed', description: 'Please try again', variant: 'destructive' })
    }
  }

  const onSignup = async () => {
    try {
      await signup({ name: form.name || 'New User', email: form.email, password: form.password })
      toast({ title: 'Account created', description: 'Redirecting to dashboard...' })
    } catch {
      toast({ title: 'Signup failed', description: 'Please try again', variant: 'destructive' })
    }
  }

  const onReset = async () => {
    try {
      await reset({ emailOrPhone: form.emailOrPhone })
      toast({ title: 'Reset link sent', description: 'Check your email/SMS' })
    } catch {
      toast({ title: 'Request failed', description: 'Please try again', variant: 'destructive' })
    }
  }

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
      <Card className="max-w-md mx-auto bg-white/70 backdrop-blur border-0 shadow-xl">
        <CardHeader>
          {variant === 'login' && (
            <>
              <CardTitle>Welcome back</CardTitle>
              <CardDescription>Sign in to access your services</CardDescription>
            </>
          )}
          {variant === 'signup' && (
            <>
              <CardTitle>Create your account</CardTitle>
              <CardDescription>Sign up with email or phone</CardDescription>
            </>
          )}
          {variant === 'reset' && (
            <>
              <CardTitle>Reset Password</CardTitle>
              <CardDescription>Receive a reset link or OTP</CardDescription>
            </>
          )}
        </CardHeader>
        <CardContent>
          {variant === 'login' && (
            <div className="space-y-4">
              <div className="mb-4 grid grid-cols-3 gap-2">
                {(['email', 'phone', 'aadhaar'] as const).map((m) => (
                  <Button key={m} variant={method === m ? 'government' : 'outline'} onClick={() => setMethod(m)} className="rounded-xl">
                    {m.charAt(0).toUpperCase() + m.slice(1)}
                  </Button>
                ))}
              </div>

              {method === 'email' && (
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input id="email" type="email" placeholder="you@example.com" value={form.email} onChange={setField('email')} />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="password">Password</Label>
                    <Input id="password" type="password" placeholder="••••••••" value={form.password} onChange={setField('password')} />
                  </div>
                  <Button disabled={loading} onClick={onLogin} className="w-full rounded-xl bg-gradient-to-r from-government-600 to-government-700">
                    {loading ? 'Signing in...' : 'Login'}
                  </Button>
                </div>
              )}

              {method === 'phone' && (
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone</Label>
                    <Input id="phone" type="tel" placeholder="+91 98765 43210" value={form.phone} onChange={setField('phone')} />
                  </div>
                  <Button disabled={loading} onClick={() => toast({ title: 'OTP sent', description: 'Use 123456 for demo' })} className="w-full rounded-xl bg-gradient-to-r from-government-600 to-government-700">Send OTP</Button>
                  <div className="space-y-2">
                    <Label htmlFor="otp">Enter OTP</Label>
                    <Input id="otp" type="text" placeholder="123456" value={form.otp} onChange={setField('otp')} />
                  </div>
                  <Button disabled={loading} onClick={onLogin} className="w-full rounded-xl" variant="government">{loading ? 'Verifying...' : 'Verify & Login'}</Button>
                </div>
              )}

              {method === 'aadhaar' && (
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="aadhaar">Aadhaar Number</Label>
                    <Input id="aadhaar" type="text" placeholder="XXXX-XXXX-XXXX" value={form.aadhaar} onChange={setField('aadhaar')} />
                  </div>
                  <Button disabled={loading} onClick={() => toast({ title: 'OTP sent', description: 'Use 123456 for demo' })} className="w-full rounded-xl bg-gradient-to-r from-government-600 to-government-700">Send OTP</Button>
                  <div className="space-y-2">
                    <Label htmlFor="otp2">Enter OTP</Label>
                    <Input id="otp2" type="text" placeholder="123456" value={form.otp} onChange={setField('otp')} />
                  </div>
                  <Button disabled={loading} onClick={onLogin} className="w-full rounded-xl" variant="government">{loading ? 'Verifying...' : 'Verify & Login'}</Button>
                </div>
              )}
            </div>
          )}

          {variant === 'signup' && (
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="name">Full Name</Label>
                <Input id="name" placeholder="John Doe" value={form.name} onChange={setField('name')} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input id="email" type="email" placeholder="you@example.com" value={form.email} onChange={setField('email')} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="phone">Phone</Label>
                <Input id="phone" type="tel" placeholder="+91 98765 43210" value={form.phone} onChange={setField('phone')} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <Input id="password" type="password" placeholder="••••••••" value={form.password} onChange={setField('password')} />
              </div>
              <Button disabled={loading} onClick={onSignup} className="w-full rounded-xl" variant="government">{loading ? 'Creating...' : 'Create Account'}</Button>
            </div>
          )}

          {variant === 'reset' && (
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="emailOrPhone">Email or Phone</Label>
                <Input id="emailOrPhone" placeholder="you@example.com / +91 98765 43210" value={form.emailOrPhone} onChange={setField('emailOrPhone')} />
              </div>
              <Button disabled={loading} onClick={onReset} className="w-full rounded-xl" variant="government">{loading ? 'Sending...' : 'Send Reset Link'}</Button>
            </div>
          )}
        </CardContent>
      </Card>
    </motion.div>
  )
}
