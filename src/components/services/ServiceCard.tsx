"use client"
import { memo } from 'react'
import { motion } from 'framer-motion'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { LucideIcon } from 'lucide-react'

function ServiceCardBase({ icon: Icon, title, description, onApply }: { icon: LucideIcon, title: string, description: string, onApply: () => void }) {
  return (
    <motion.div whileHover={{ y: -6, scale: 1.02 }} whileTap={{ scale: 0.98 }}>
      <Card className="h-full bg-gradient-to-br from-white to-gray-50 border-0 shadow-lg">
        <CardHeader className="text-center pb-4">
          <div className="w-16 h-16 bg-government-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <Icon className="h-8 w-8 text-white" />
          </div>
          <CardTitle className="text-xl">{title}</CardTitle>
        </CardHeader>
        <CardContent className="text-center">
          <CardDescription className="mb-4">{description}</CardDescription>
          <Button variant="government" className="rounded-xl" onClick={onApply}>Apply</Button>
        </CardContent>
      </Card>
    </motion.div>
  )
}

export default memo(ServiceCardBase)
