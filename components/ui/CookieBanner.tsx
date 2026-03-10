'use client'
import { useState, useEffect } from 'react'

export default function CookieBanner() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const consent = localStorage.getItem('cookie-consent')
    if (!consent) setVisible(true)
  }, [])

  const accept = () => {
    localStorage.setItem('cookie-consent', 'accepted')
    setVisible(false)
    // Enable GA if accepted
    if (typeof window !== 'undefined') {
      (window as any).gtag?.('consent', 'update', {
        analytics_storage: 'granted',
      })
    }
  }

  const decline = () => {
    localStorage.setItem('cookie-consent', 'declined')
    setVisible(false)
  }

  if (!visible) return null

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-gray-200 shadow-lg">
      <div className="max-w-7xl mx-auto px-6 py-5 flex flex-col sm:flex-row items-start sm:items-center gap-4 justify-between">
        <div className="flex-1">
          <p className="text-sm text-gray-700">
            Diese Website verwendet Cookies, um Ihnen das bestmögliche Erlebnis zu bieten. 
            Mit der Nutzung der Website erklären Sie sich mit unserer{' '}
            <a href="/datenschutz" className="underline hover:text-brand-teal">Datenschutzerklärung</a>{' '}
            einverstanden.
          </p>
        </div>
        <div className="flex gap-3 flex-shrink-0">
          <button
            onClick={decline}
            className="px-4 py-2 text-sm text-gray-600 border border-gray-300 rounded-full hover:bg-gray-50 transition-colors"
          >
            Ablehnen
          </button>
          <button
            onClick={accept}
            className="px-5 py-2 text-sm text-white rounded-full transition-colors"
            style={{ background: '#2C7873' }}
          >
            Akzeptieren
          </button>
        </div>
      </div>
    </div>
  )
}
