"use client"
import React from 'react'

type Props = {
  fallback?: React.ReactNode
  children: React.ReactNode
}

export class ErrorBoundary extends React.Component<Props, { hasError: boolean; error?: any }> {
  constructor(props: Props) {
    super(props)
    this.state = { hasError: false }
  }

  static getDerivedStateFromError(error: any) {
    return { hasError: true, error }
  }

  componentDidCatch(error: any, errorInfo: any) {
    if (process.env.NODE_ENV !== 'production') {
      // eslint-disable-next-line no-console
      console.error('ErrorBoundary caught an error', error, errorInfo)
    }
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback ?? (
        <div className="p-6 rounded-xl border bg-white/70 backdrop-blur text-sm text-red-700">
          Something went wrong. Please try again later.
        </div>
      )
    }
    return this.props.children
  }
}
