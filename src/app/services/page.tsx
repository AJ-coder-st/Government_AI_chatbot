'use client'
import { useState } from 'react'
import { motion } from 'framer-motion'
import ServiceCard from '@/components/services/ServiceCard'
import ServiceModal from '@/components/services/ServiceModal'
import { services, type ServiceItem } from '@/lib/constants'

export default function Page() {
  const [open, setOpen] = useState(false)
  const [activeService, setActiveService] = useState<string>('')

  return (
    <motion.main initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="min-h-screen bg-white">
      <section className="py-16 bg-gradient-to-br from-slate-50 to-blue-50">
        <div className="container mx-auto px-6">
          <h1 className="text-4xl font-bold mb-2">Services</h1>
          <p className="text-gray-600 mb-8">Choose a service to get started</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {services.map((s: ServiceItem) => (
              <ServiceCard key={s.title} icon={s.icon} title={s.title} description={s.description} onApply={() => { setActiveService(s.title); setOpen(true) }} />
            ))}
          </div>
        </div>
      </section>

      <ServiceModal open={open} onOpenChange={setOpen} service={activeService} />
    </motion.main>
  )
}
