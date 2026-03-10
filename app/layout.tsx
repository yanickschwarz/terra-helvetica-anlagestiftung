import type { Metadata } from 'next'
import './globals.css'
import Navigation from '@/components/layout/Navigation'
import Footer from '@/components/layout/Footer'
import CookieBanner from '@/components/ui/CookieBanner'
import GoogleAnalytics from '@/components/ui/GoogleAnalytics'

export const metadata: Metadata = {
  title: 'Terra Helvetica Anlagestiftung | Die nachhaltige Anlagestiftung für bezahlbaren Wohnraum',
  description: 'Die Terra Helvetica Anlagestiftung investiert in nachhaltige Immobilienanlagen und setzt den Fokus auf bezahlbares Wohnen.',
  metadataBase: new URL('https://www.terrahelvetica-anlagestiftung.ch'),
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="de">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap" rel="stylesheet" />
      </head>
      <body>
        <GoogleAnalytics />
        <Navigation />
        <main>{children}</main>
        <Footer />
        <CookieBanner />
      </body>
    </html>
  )
}
