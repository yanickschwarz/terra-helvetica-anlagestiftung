import type { Metadata } from 'next'
import './globals.css'
import Navigation from '@/components/layout/Navigation'
import Footer from '@/components/layout/Footer'
import CookieBanner from '@/components/ui/CookieBanner'
import GoogleAnalytics from '@/components/ui/GoogleAnalytics'

export const metadata: Metadata = {
  title: {
    default: 'Terra Helvetica Anlagestiftung | Die nachhaltige Anlagestiftung für bezahlbaren Wohnraum',
    template: '%s | Terra Helvetica Anlagestiftung',
  },
  description: 'Die Terra Helvetica Anlagestiftung investiert in nachhaltige Immobilienanlagen und setzt den Fokus auf bezahlbares Wohnen.',
  metadataBase: new URL('https://www.terrahelvetica-anlagestiftung.ch'),
  openGraph: {
    siteName: 'Terra Helvetica Anlagestiftung',
    locale: 'de_CH',
    type: 'website',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="de">
      <body>
        <GoogleAnalytics />
        <Navigation />
        <main style={{ paddingTop: 'var(--nav-height)' }}>
          {children}
        </main>
        <Footer />
        <CookieBanner />
      </body>
    </html>
  )
}
