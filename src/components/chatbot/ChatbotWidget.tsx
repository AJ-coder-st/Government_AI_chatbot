"use client"
import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { MessageCircle } from 'lucide-react'
import { useChatbot } from '@/components/chatbot/ChatbotProvider'
import { api } from '@/lib/api'

export default function ChatbotWidget() {
  const { open, toggleChat, closeChat } = useChatbot()
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [messages, setMessages] = useState<{ role: 'user' | 'assistant'; text: string }[]>([])

  const send = async () => {
    const q = input.trim()
    if (!q || loading) return
    setMessages((m) => [...m, { role: 'user', text: q }])
    setInput('')
    setLoading(true)
    try {
      const res = await api.chat({ query: q })
      const reply = res.reply || res.message || 'Sorry, I could not process that.'
      setMessages((m) => [...m, { role: 'assistant', text: reply }])
    } catch (e: any) {
      setMessages((m) => [...m, { role: 'assistant', text: e?.message || 'Request failed' }])
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      <motion.div initial={{ scale: 0, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 0.5, delay: 1.0 }} className="fixed bottom-6 right-6 z-50">
        <Button size="icon" className="w-16 h-16 rounded-full bg-government-600 hover:bg-government-700 shadow-2xl focus:outline-none focus:ring-4 focus:ring-blue-300/50" onClick={toggleChat} aria-label="Open chatbot">
          <MessageCircle className="h-8 w-8 text-white" />
        </Button>
      </motion.div>

      <AnimatePresence>
        {open && (
          <motion.div className="fixed inset-0 z-50 flex items-end justify-end"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            {/* Non-blocking translucent backdrop that allows quick dismiss */}
            <div className="absolute inset-0 bg-black/40" onClick={closeChat} />
            <motion.div
              initial={{ y: 24, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 24, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 280, damping: 26 }}
              className="relative z-10 m-4 sm:m-6 w-full max-w-md rounded-2xl bg-white shadow-2xl"
              role="dialog" aria-modal="true" aria-label="AI Assistant"
            >
              <div className="p-4 border-b flex items-center justify-between">
                <h3 className="text-lg font-semibold">AI Assistant</h3>
                <button className="text-gray-500 hover:text-gray-800" onClick={closeChat} aria-label="Close chatbot">Close</button>
              </div>
              <div className="p-4 space-y-3 max-h-[60vh] overflow-y-auto">
                {messages.length === 0 && (
                  <p className="text-gray-600">Ask about services, documents, or application status.</p>
                )}
                {messages.map((m, i) => (
                  <div key={i} className={m.role === 'user' ? 'text-right' : 'text-left'}>
                    <span className={`inline-block px-3 py-2 rounded-2xl ${m.role === 'user' ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-900'}`}>
                      {m.text}
                    </span>
                  </div>
                ))}
                {loading && <p className="text-sm text-gray-500">Thinking…</p>}
              </div>
              <div className="p-4 border-t flex gap-2">
                <input
                  className="flex-1 h-11 rounded-xl border px-4"
                  placeholder="Type your question..."
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => { if (e.key === 'Enter') send() }}
                  disabled={loading}
                />
                <Button className="rounded-xl" onClick={send} disabled={loading}>Send</Button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

