'use client'
import { motion } from 'framer-motion'
import AuthForm from '@/components/auth/AuthForm'

export default function Page() {
  return (
    <motion.main initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 flex items-center justify-center px-6 py-12">
      <AuthForm variant="signup" />
    </motion.main>
  )
}
