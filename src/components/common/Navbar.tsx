"use client"
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Button } from '@/components/ui/button'

const links = [
  { href: '/', label: 'Home' },
  { href: '/services', label: 'Services' },
  { href: '/dashboard', label: 'Dashboard' },
  { href: '/admin', label: 'Admin' },
  { href: '/login', label: 'Login' },
]

export default function Navbar() {
  const pathname = usePathname()
  return (
    <header className="sticky top-0 z-40 w-full border-b bg-white/70 backdrop-blur">
      <div className="container mx-auto px-6 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-government-600" />
          <span className="font-semibold">GovPortal</span>
        </Link>
        <nav className="hidden md:flex items-center gap-2">
          {links.map((l) => (
            <Link prefetch key={l.href} href={l.href} className={`relative px-3 py-2 rounded-xl text-sm font-medium transition-colors hover:text-government-700 ${pathname === l.href ? 'text-government-700' : 'text-gray-600'}`}>
              <span className="after:absolute after:left-3 after:right-3 after:-bottom-0.5 after:h-0.5 after:rounded-full after:bg-government-600 after:scale-x-0 hover:after:scale-x-100 after:origin-left after:transition-transform">
                {l.label}
              </span>
            </Link>
          ))}
        </nav>
        <div className="md:hidden">
          <Link href="/login"><Button size="sm" className="rounded-xl">Login</Button></Link>
        </div>
      </div>
    </header>
  )
}
