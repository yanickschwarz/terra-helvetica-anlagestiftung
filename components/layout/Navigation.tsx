'use client'
import { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'

const navItems = [
  {
    label: 'Anlagegruppe',
    href: '/anlagegruppe',
    children: [
      { label: 'Portfolio', href: '/portfolio' },
    ]
  },
  {
    label: 'Über uns',
    href: '/ueberuns',
    children: [
      { label: 'Stiftungsrat', href: '/ueberuns#stiftungsrat' },
      { label: 'Team', href: '/ueberuns#team' },
    ]
  },
  { label: 'Dokumente', href: '/dokumente' },
  {
    label: 'News',
    href: '/news',
    children: [
      { label: 'Geschäftsberichte', href: '/news#geschaeftsberichte' },
      { label: 'Reportings', href: '/news#reportings' },
      { label: 'Newsletter', href: '/news#newsletter' },
    ]
  },
]

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const pathname = usePathname()
  const isAdmin = pathname?.startsWith('/admin')

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  if (isAdmin) return null

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-white shadow-sm' : 'bg-white/95 backdrop-blur-sm'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between h-20">
        {/* Logo */}
        <Link href="/" className="flex items-center flex-shrink-0">
          <Image
            src="/images/logo.png"
            alt="Terra Helvetica Anlagestiftung"
            width={180}
            height={55}
            className="h-12 w-auto"
            priority
          />
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <div key={item.href} className="relative nav-item group">
              <Link
                href={item.href}
                className={`text-sm font-medium transition-colors hover:text-brand-teal ${
                  pathname === item.href ? 'text-brand-teal' : 'text-gray-800'
                }`}
              >
                {item.label}
              </Link>
              {item.children && (
                <div className="absolute top-full left-0 mt-2 w-48 bg-white shadow-lg rounded-lg py-2 nav-dropdown">
                  {item.children.map((child) => (
                    <Link
                      key={child.href}
                      href={child.href}
                      className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-brand-teal transition-colors"
                    >
                      {child.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}

          <Link
            href="/kontakt"
            className="px-5 py-2 rounded-full border-2 text-sm font-medium transition-all"
            style={{ borderColor: '#2C7873', color: '#2C7873' }}
            onMouseEnter={(e) => {
              const el = e.currentTarget as HTMLElement
              el.style.background = '#2C7873'
              el.style.color = 'white'
            }}
            onMouseLeave={(e) => {
              const el = e.currentTarget as HTMLElement
              el.style.background = 'transparent'
              el.style.color = '#2C7873'
            }}
          >
            Kontakt
          </Link>
        </nav>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden p-2 rounded-lg"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Menu"
        >
          <div className="space-y-1.5">
            <span className={`block h-0.5 w-6 bg-gray-800 transition-transform ${mobileOpen ? 'rotate-45 translate-y-2' : ''}`} />
            <span className={`block h-0.5 w-6 bg-gray-800 transition-opacity ${mobileOpen ? 'opacity-0' : ''}`} />
            <span className={`block h-0.5 w-6 bg-gray-800 transition-transform ${mobileOpen ? '-rotate-45 -translate-y-2' : ''}`} />
          </div>
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 py-4 px-6">
          {navItems.map((item) => (
            <div key={item.href}>
              <Link
                href={item.href}
                className="block py-3 text-gray-800 font-medium border-b border-gray-50"
                onClick={() => setMobileOpen(false)}
              >
                {item.label}
              </Link>
              {item.children?.map((child) => (
                <Link
                  key={child.href}
                  href={child.href}
                  className="block py-2 pl-4 text-sm text-gray-600"
                  onClick={() => setMobileOpen(false)}
                >
                  {child.label}
                </Link>
              ))}
            </div>
          ))}
          <Link
            href="/kontakt"
            className="mt-4 block text-center py-3 rounded-full text-sm font-medium text-white"
            style={{ background: '#2C7873' }}
            onClick={() => setMobileOpen(false)}
          >
            Kontakt
          </Link>
        </div>
      )}
    </header>
  )
}
