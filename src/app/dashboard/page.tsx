'use client'
import { motion } from 'framer-motion'
import dynamic from 'next/dynamic'
import { Skeleton } from '@/components/ui/skeleton'

const Sidebar = dynamic(() => import('@/components/dashboard/Sidebar'), {
  ssr: false,
  loading: () => <Skeleton className="h-72 w-full rounded-xl" />,
})
const ProfileCard = dynamic(() => import('@/components/dashboard/ProfileCard'), {
  ssr: false,
  loading: () => <Skeleton className="h-56 w-full rounded-xl" />,
})
const DocumentUploader = dynamic(() => import('@/components/dashboard/DocumentUploader'), {
  ssr: false,
  loading: () => <Skeleton className="h-64 w-full rounded-xl" />,
})
const StatusTracker = dynamic(() => import('@/components/dashboard/StatusTracker'), {
  ssr: false,
  loading: () => <Skeleton className="h-48 w-full rounded-xl" />,
})
const NotificationsPanel = dynamic(() => import('@/components/dashboard/NotificationsPanel'), {
  ssr: false,
  loading: () => <Skeleton className="h-72 w-full rounded-xl" />,
})

export default function Page() {
  return (
    <motion.main initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 px-6 py-12">
      <div className="container mx-auto grid grid-cols-1 lg:grid-cols-4 gap-6">
        <div className="lg:col-span-1"><Sidebar /></div>
        <div className="lg:col-span-2 space-y-6">
          <section id="profile"><ProfileCard /></section>
          <section id="documents"><DocumentUploader /></section>
          <section id="services"><StatusTracker /></section>
        </div>
        <div className="lg:col-span-1">
          <NotificationsPanel />
        </div>
      </div>
    </motion.main>
  )
}

