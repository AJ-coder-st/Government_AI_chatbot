import { FileText, CreditCard, Shield, Search, Building2, LucideIcon } from 'lucide-react'

export type ServiceItem = {
  icon: LucideIcon
  title: string
  description: string
}

export const services: ServiceItem[] = [
  { icon: FileText, title: 'Birth Certificate', description: 'Apply or renew birth certificate' },
  { icon: CreditCard, title: 'Licenses', description: "Driver's license, business permits, more" },
  { icon: Shield, title: 'Permits', description: 'Construction, event, and special permits' },
  { icon: Building2, title: 'Payments', description: 'Pay taxes, fines, and fees' },
  { icon: Search, title: 'Tracking', description: 'Track your application status' },
]

export const STATUSES = ['Submitted', 'Under Review', 'Approved', 'Rejected'] as const
