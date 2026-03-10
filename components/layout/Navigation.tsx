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

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  if (pathname?.startsWith('/admin')) return null

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
      style={{
        height: 'var(--nav-height)',
        background: scrolled ? 'rgba(255,255,255,0.98)' : 'rgba(255,255,255,0.95)',
        backdropFilter: 'blur(8px)',
        borderBottom: scrolled ? '1px solid rgba(0,0,0,0.06)' : '1px solid transparent',
        boxShadow: scrolled ? '0 1px 20px rgba(0,0,0,0.06)' : 'none',
      }}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10 h-full flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex-shrink-0 flex items-center">
          <Image
            src="/images/logo.png"
            alt="Terra Helvetica Anlagestiftung"
            width={200}
            height={60}
            className="h-11 w-auto"
            priority
          />
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-7">
          {navItems.map((item) => (
            <div key={item.href} className="relative nav-item">
              <Link
                href={item.href}
                className="text-sm font-medium transition-colors duration-150 hover:text-[#2C7873]"
                style={{ color: pathname === item.href ? '#2C7873' : '#1a1a1a' }}
              >
                {item.label}
              </Link>
              {item.children && (
                <div className="absolute top-full left-0 pt-2 nav-dropdown" style={{ minWidth: '180px' }}>
                  <div className="bg-white rounded-xl shadow-lg border border-gray-100 py-1.5 overflow-hidden">
                    {item.children.map((child) => (
                      <Link
                        key={child.href}
                        href={child.href}
                        className="block px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 hover:text-[#2C7873] transition-colors"
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}

          <Link
            href="/kontakt"
            className="ml-2 px-5 py-2.5 rounded-full text-sm font-medium border-2 transition-all duration-200 hover:bg-[#2C7873] hover:text-white"
            style={{ borderColor: '#2C7873', color: '#2C7873' }}
          >
            Kontakt
          </Link>
        </nav>

        {/* Mobile hamburger */}
        <button
          className="md:hidden flex flex-col gap-1.5 p-2"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Menu öffnen"
        >
          <span className={`block w-6 h-0.5 bg-gray-800 transition-all duration-300 ${mobileOpen ? 'rotate-45 translate-y-2' : ''}`} />
          <span className={`block w-6 h-0.5 bg-gray-800 transition-all duration-300 ${mobileOpen ? 'opacity-0' : ''}`} />
          <span className={`block w-6 h-0.5 bg-gray-800 transition-all duration-300 ${mobileOpen ? '-rotate-45 -translate-y-2' : ''}`} />
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 bg-white border-t border-gray-100`}
        style={{ maxHeight: mobileOpen ? '500px' : '0' }}
      >
        <div className="px-6 py-4 space-y-1">
          {navItems.map((item) => (
            <div key={item.href}>
              <Link
                href={item.href}
                className="block py-3 text-base font-medium text-gray-900 border-b border-gray-50"
                onClick={() => setMobileOpen(false)}
              >
                {item.label}
              </Link>
              {item.children?.map((child) => (
                <Link
                  key={child.href}
                  href={child.href}
                  className="block py-2 pl-4 text-sm text-gray-500 hover:text-[#2C7873]"
                  onClick={() => setMobileOpen(false)}
                >
                  {child.label}
                </Link>
              ))}
            </div>
          ))}
          <div className="pt-3 pb-2">
            <Link
              href="/kontakt"
              className="block text-center py-3 rounded-full text-sm font-medium text-white"
              style={{ background: '#2C7873' }}
              onClick={() => setMobileOpen(false)}
            >
              Kontakt
            </Link>
          </div>
        </div>
      </div>
    </header>
  )
}
