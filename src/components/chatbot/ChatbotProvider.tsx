"use client"
import { createContext, useContext, useState, useCallback, ReactNode } from 'react'

interface ChatbotContextValue {
  open: boolean
  openChat: () => void
  closeChat: () => void
  toggleChat: () => void
}

const ChatbotContext = createContext<ChatbotContextValue | undefined>(undefined)

export function useChatbot() {
  const ctx = useContext(ChatbotContext)
  if (!ctx) throw new Error('useChatbot must be used within ChatbotProvider')
  return ctx
}

export function ChatbotProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false)

  const openChat = useCallback(() => setOpen(true), [])
  const closeChat = useCallback(() => setOpen(false), [])
  const toggleChat = useCallback(() => setOpen((v) => !v), [])

  return (
    <ChatbotContext.Provider value={{ open, openChat, closeChat, toggleChat }}>
      {children}
    </ChatbotContext.Provider>
  )
}
