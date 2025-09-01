"use client"
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { User, Files, FolderOpen, Settings } from 'lucide-react'

const items = [
  { href: '/dashboard', label: 'Profile', icon: User },
  { href: '/dashboard#documents', label: 'Documents', icon: Files },
  { href: '/dashboard#services', label: 'My Services', icon: FolderOpen },
  { href: '/dashboard#settings', label: 'Settings', icon: Settings },
]

export default function Sidebar() {
  const pathname = usePathname()
  return (
    <aside className="rounded-2xl bg-white/80 backdrop-blur p-4 shadow-xl sticky top-20">
      <nav className="space-y-1">
        {items.map((i) => (
          <Link key={i.href} href={i.href} className="flex items-center gap-3 px-3 py-2 rounded-xl hover:bg-gray-100 group">
            <i.icon className={`h-5 w-5 ${pathname === i.href ? 'text-government-700' : 'text-gray-500'} group-hover:text-government-700`} />
            <span className={`text-sm font-medium ${pathname === i.href ? 'text-government-700' : 'text-gray-700'}`}>{i.label}</span>
          </Link>
        ))}
      </nav>
    </aside>
  )
}
