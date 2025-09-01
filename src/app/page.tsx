'use client'

import { useState, useCallback, useEffect } from 'react'
import { motion } from 'framer-motion'
import dynamic from 'next/dynamic'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { 
  FileText, 
  CreditCard, 
  Shield, 
  MapPin, 
  Search,
  Phone,
  Mail,
  ExternalLink,
  Users,
  Clock,
  TrendingUp,
  CheckCircle
} from 'lucide-react'
import { ErrorBoundary } from '@/components/providers/ErrorBoundary'

const Spline = dynamic(() => import('@splinetool/react-spline').then(m => m.default), {
  ssr: false,
  loading: () => (
    <div className="absolute inset-0 bg-gradient-to-br from-blue-600/20 to-purple-600/10 animate-pulse" />
  ),
})

export default function Home() {
  const [counters, setCounters] = useState({ paperworkReduction: 0, activeUsers: 0, servicesProcessed: 0 })

  // Simple counters update (no Anime.js)
  useEffect(() => {
    const timer = setTimeout(() => {
      setCounters({ paperworkReduction: 70, activeUsers: 250000, servicesProcessed: 1200000 })
    }, 600)
    return () => clearTimeout(timer)
  }, [])

  const services = [
    {
      icon: FileText,
      title: "Birth Certificate",
      description: "Apply for or renew birth certificates online",
      color: "bg-blue-500"
    },
    {
      icon: CreditCard,
      title: "Licenses",
      description: "Driver's license, business permits, and more",
      color: "bg-green-500"
    },
    {
      icon: Shield,
      title: "Permits",
      description: "Construction, event, and special permits",
      color: "bg-purple-500"
    },
    {
      icon: CreditCard,
      title: "Payments",
      description: "Pay taxes, fines, and government fees",
      color: "bg-orange-500"
    },
    {
      icon: Search,
      title: "Tracking",
      description: "Track your application status in real-time",
      color: "bg-red-500"
    }
  ]

  const stats = [
    {
      icon: TrendingUp,
      value: counters.paperworkReduction,
      suffix: "%",
      label: "Less Paperwork",
      description: "Reduction in physical documentation"
    },
    {
      icon: Clock,
      value: 24,
      suffix: "/7",
      label: "Access",
      description: "Round-the-clock service availability"
    },
    {
      icon: Users,
      value: Math.floor(counters.activeUsers / 1000),
      suffix: "K+",
      label: "Active Users",
      description: "Citizens using our platform"
    },
    {
      icon: CheckCircle,
      value: Math.floor(counters.servicesProcessed / 1000),
      suffix: "K+",
      label: "Services Processed",
      description: "Successful service completions"
    }
  ]

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      {/* Hero Section with Spline Background */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="spline-container absolute inset-0 -z-10 pointer-events-auto">
          <ErrorBoundary fallback={<div className="absolute inset-0 bg-gradient-to-br from-blue-600/20 to-purple-600/10" /> }>
            <Spline scene="https://prod.spline.design/ndXMjzoGsvgggeyQ/scene.splinecode" />
          </ErrorBoundary>
        </div>
        {/* Overlay for text readability (do not block pointer events to Spline) */}
        <div aria-hidden className="absolute inset-0 bg-gradient-to-b from-slate-900/40 via-slate-900/35 to-slate-900/30 pointer-events-none" />
        
        <div className="hero-content container mx-auto px-6 text-center pointer-events-none">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl mx-auto"
          >
            <h1 className="hero-title text-5xl md:text-7xl font-extrabold mb-6 leading-tight text-white drop-shadow-[0_2px_12px_rgba(0,0,0,0.25)]">
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-cyan-200 to-white">
                One Portal. All Government Services.
              </span>
            </h1>
            <p className="hero-sub text-xl md:text-2xl text-slate-100/90 mb-8 max-w-2xl mx-auto">
              Experience seamless government services with AI-powered assistance. 
              Fast, secure, and available 24/7.
            </p>
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.3 }} className="flex items-center justify-center gap-4 pointer-events-auto">
              <CTAButton className="cta-btn pointer-events-auto" label="Get Started" icon={<ExternalLink className="ml-2 h-5 w-5" />} />
              <CTAButton className="cta-btn pointer-events-auto" label="Login" href="/login" />
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Services Grid Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Essential Services
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Access all government services from one unified platform
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -10, scale: 1.02 }}
                className="group"
              >
                <Card className="h-full bg-gradient-to-br from-white to-gray-50 border-0 shadow-lg hover:shadow-2xl transition-all duration-300 cursor-pointer">
                  <CardHeader className="text-center pb-4">
                    <div className={`w-16 h-16 ${service.color} rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300`}>
                      <service.icon className="h-8 w-8 text-white" />
                    </div>
                    <CardTitle className="text-xl font-semibold text-gray-900">
                      {service.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="text-center">
                    <CardDescription className="text-gray-600">
                      {service.description}
                    </CardDescription>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="py-20 bg-gradient-to-r from-government-600 to-government-800">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Impact & Results
            </h2>
            <p className="text-xl text-blue-100 max-w-2xl mx-auto">
              Transforming government services through digital innovation
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <Card className="bg-white/10 backdrop-blur-lg border-white/20 text-white hover:bg-white/20 transition-all duration-300">
                  <CardHeader className="pb-4">
                    <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
                      <stat.icon className="h-8 w-8 text-white" />
                    </div>
                    <div className="text-4xl md:text-5xl font-bold mb-2">
                      {stat.value}{stat.suffix}
                    </div>
                    <CardTitle className="text-xl font-semibold">
                      {stat.label}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-blue-100">
                      {stat.description}
                    </CardDescription>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-16">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 bg-government-600 rounded-xl flex items-center justify-center mr-4">
                  <Shield className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold">GovPortal</h3>
                  <p className="text-gray-400">Government Service Platform</p>
                </div>
              </div>
              <p className="text-gray-400 mb-6 max-w-md">
                Streamlining government services through innovative technology 
                and AI-powered assistance for better citizen experience.
              </p>
              <div className="flex space-x-4">
                <Button variant="outline" size="icon" className="border-gray-600 text-gray-400 hover:text-white hover:border-white">
                  <Phone className="h-4 w-4" />
                </Button>
                <Button variant="outline" size="icon" className="border-gray-600 text-gray-400 hover:text-white hover:border-white">
                  <Mail className="h-4 w-4" />
                </Button>
                <Button variant="outline" size="icon" className="border-gray-600 text-gray-400 hover:text-white hover:border-white">
                  <MapPin className="h-4 w-4" />
                </Button>
              </div>
            </div>

            <div>
              <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">Services</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Support</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Documentation</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-lg font-semibold mb-4">Contact Info</h4>
              <ul className="space-y-2 text-gray-400">
                <li className="flex items-center">
                  <Phone className="h-4 w-4 mr-2" />
                  1-800-GOV-HELP
                </li>
                <li className="flex items-center">
                  <Mail className="h-4 w-4 mr-2" />
                  support@govportal.gov
                </li>
                <li className="flex items-center">
                  <MapPin className="h-4 w-4 mr-2" />
                  Washington, DC
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-800 mt-12 pt-8 text-center text-gray-400">
            <p>&copy; 2024 Government Service Portal. All rights reserved.</p>
          </div>
        </div>
      </footer>

    </main>
  )
}

// CTA Button with ripple and motion-friendly interactions
function CTAButton({ label, href, icon, className = '' }: { label: string; href?: string; icon?: React.ReactNode; className?: string }) {
  const onClick = useCallback<React.MouseEventHandler<HTMLButtonElement>>((e) => {
    const btn = e.currentTarget
    const rect = btn.getBoundingClientRect()
    const ripple = document.createElement('span')
    const size = Math.max(rect.width, rect.height)
    ripple.style.position = 'absolute'
    ripple.style.borderRadius = '9999px'
    ripple.style.pointerEvents = 'none'
    ripple.style.width = ripple.style.height = `${size}px`
    ripple.style.left = `${e.clientX - rect.left - size / 2}px`
    ripple.style.top = `${e.clientY - rect.top - size / 2}px`
    ripple.style.background = 'rgba(255,255,255,0.45)'
    ripple.style.transform = 'scale(0)'
    ripple.style.opacity = '0.8'
    ripple.style.transition = 'transform 500ms ease, opacity 700ms ease'
    btn.appendChild(ripple)
    requestAnimationFrame(() => {
      ripple.style.transform = 'scale(2.2)'
      ripple.style.opacity = '0'
    })
    setTimeout(() => ripple.remove(), 750)
  }, [])

  if (href) {
    return (
      <Button asChild size="xl" className={`relative overflow-hidden bg-white text-slate-900 hover:bg-gray-100 shadow-2xl hover:shadow-3xl transition will-change-transform hover:scale-[1.03] active:scale-[0.98] ${className}`}>
        <Link href={href} aria-label={label}>
          <span className="px-6 py-3 rounded-xl inline-flex items-center">{label}{icon}</span>
        </Link>
      </Button>
    )
  }
  return (
    <Button size="xl" className={`relative overflow-hidden bg-white text-slate-900 hover:bg-gray-100 shadow-2xl hover:shadow-3xl transition will-change-transform hover:scale-[1.03] active:scale-[0.98] ${className}`} onClick={onClick}>
      <span className="flex items-center">{label}{icon}</span>
    </Button>
  )
}
