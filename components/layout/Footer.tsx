import Link from 'next/link'
import Image from 'next/image'

export default function Footer() {
  return (
    <footer style={{ background: '#1a1a1a' }} className="text-white">
      <div className="max-w-7xl mx-auto px-8 md:px-16 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-14">
          {/* Logo + address */}
          <div className="md:col-span-1">
            <Image
              src="/images/logo.png"
              alt="Terra Helvetica"
              width={160}
              height={48}
              className="h-10 w-auto mb-6 brightness-0 invert"
            />
            <address className="not-italic text-sm leading-7 text-gray-400">
              Terra Helvetica Anlagestiftung<br />
              Bahnhofstrasse 92<br />
              8500 Frauenfeld<br />
              <a href="tel:+41525114400" className="hover:text-white transition-colors">+41 52 511 44 00</a><br />
              <a href="mailto:info@terrahelvetica-anlagestiftung.ch" className="hover:text-white transition-colors">
                info@terrahelvetica-anlagestiftung.ch
              </a>
            </address>
          </div>

          {/* Anlagegruppe */}
          <div>
            <h4 className="text-sm font-semibold text-white mb-5 tracking-wide">Anlagegruppe</h4>
            <ul className="space-y-3">
              {[
                { label: 'Anlagegruppe', href: '/anlagegruppe' },
                { label: 'Portfolio', href: '/portfolio' },
              ].map(item => (
                <li key={item.href}>
                  <Link href={item.href} className="text-sm text-gray-400 hover:text-white transition-colors">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Über uns */}
          <div>
            <h4 className="text-sm font-semibold text-white mb-5 tracking-wide">Über uns</h4>
            <ul className="space-y-3">
              {[
                { label: 'Über uns', href: '/ueberuns' },
                { label: 'Stiftungsrat', href: '/ueberuns#stiftungsrat' },
                { label: 'Team', href: '/ueberuns#team' },
              ].map(item => (
                <li key={item.href}>
                  <Link href={item.href} className="text-sm text-gray-400 hover:text-white transition-colors">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Weitere Links */}
          <div>
            <h4 className="text-sm font-semibold text-white mb-5 tracking-wide">Informationen</h4>
            <ul className="space-y-3">
              {[
                { label: 'Dokumente', href: '/dokumente' },
                { label: 'News', href: '/news' },
                { label: 'Kontakt', href: '/kontakt' },
                { label: 'Impressum', href: '/impressum' },
                { label: 'Datenschutz', href: '/datenschutz' },
              ].map(item => (
                <li key={item.href}>
                  <Link href={item.href} className="text-sm text-gray-400 hover:text-white transition-colors">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-gray-500">
            © {new Date().getFullYear()} Terra Helvetica Anlagestiftung. Alle Rechte vorbehalten.
          </p>
          <div className="flex gap-6">
            <Link href="/impressum" className="text-xs text-gray-500 hover:text-gray-300 transition-colors">Impressum</Link>
            <Link href="/datenschutz" className="text-xs text-gray-500 hover:text-gray-300 transition-colors">Datenschutz</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
