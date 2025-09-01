import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import Navbar from '@/components/common/Navbar'
import Footer from '@/components/common/Footer'
import ChatbotWidget from '@/components/chatbot/ChatbotWidget'
import { ChatbotProvider } from '@/components/chatbot/ChatbotProvider'
import { ToastProvider } from '@/components/providers/ToastProvider'
import { AuthProvider } from '@/components/providers/AuthProvider'
import PageTransition from '@/components/providers/PageTransition'
import { ErrorBoundary } from '@/components/providers/ErrorBoundary'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Government Service Portal - One Portal. All Services.',
  description: 'Automated Government Service Delivery Portal with AI Chatbot for seamless citizen services',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <ToastProvider>
          <AuthProvider>
            <ChatbotProvider>
              <Navbar />
              <PageTransition>
                {children}
              </PageTransition>
              <Footer />
              <ErrorBoundary>
                <ChatbotWidget />
              </ErrorBoundary>
            </ChatbotProvider>
          </AuthProvider>
        </ToastProvider>
      </body>
    </html>
  )
}
