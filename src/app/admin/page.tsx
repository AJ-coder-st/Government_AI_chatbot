'use client'
import { motion } from 'framer-motion'
import dynamic from 'next/dynamic'
import { Skeleton } from '@/components/ui/skeleton'

const Analytics = dynamic(() => import('@/components/admin/Analytics'), {
  ssr: false,
  loading: () => (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <Skeleton className="h-72 w-full rounded-xl" />
      <Skeleton className="h-72 w-full rounded-xl" />
    </div>
  ),
})

const SubmissionsTable = dynamic(() => import('@/components/admin/SubmissionsTable'), {
  ssr: false,
  loading: () => <Skeleton className="h-72 w-full rounded-xl" />,
})

export default function AdminPage() {
  return (
    <motion.main initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 px-6 py-12">
      <div className="container mx-auto space-y-8">
        <header className="space-y-2">
          <h1 className="text-2xl md:text-3xl font-semibold">Admin / Government Portal</h1>
          <p className="text-gray-600">Review citizen submissions and monitor analytics.</p>
        </header>
        <Analytics />
        <SubmissionsTable />
      </div>
    </motion.main>
  )
}
