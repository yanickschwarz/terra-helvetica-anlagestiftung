import Link from 'next/link'
import Image from 'next/image'

export default function Footer() {
  return (
    <footer className="bg-white border-t border-gray-100 py-16 mt-20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Logo & Contact */}
          <div className="md:col-span-1">
            <Image src="/images/logo.png" alt="Terra Helvetica" width={160} height={48} className="h-10 w-auto mb-6" />
            <div className="text-sm text-gray-600 space-y-1">
              <p className="font-medium text-gray-900">Terra Helvetica Anlagestiftung</p>
              <p>Bahnhofstrasse 92</p>
              <p>CH-8500 Frauenfeld</p>
              <p className="mt-3">
                <a href="tel:+41433117000" className="hover:text-brand-teal transition-colors">+41 43 311 70 00</a>
              </p>
              <p>
                <a href="mailto:info@terrahelvetica-anlagestiftung.ch" className="hover:text-brand-teal transition-colors text-xs break-all">
                  info@terrahelvetica-anlagestiftung.ch
                </a>
              </p>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="text-sm font-semibold text-gray-900 mb-4">Navigation</h4>
            <ul className="space-y-2 text-sm text-gray-600">
              <li><Link href="/anlagegruppe" className="hover:text-brand-teal transition-colors">Anlagegruppe</Link></li>
              <li><Link href="/portfolio" className="hover:text-brand-teal transition-colors">Portfolio</Link></li>
              <li><Link href="/ueberuns" className="hover:text-brand-teal transition-colors">Über uns</Link></li>
              <li><Link href="/dokumente" className="hover:text-brand-teal transition-colors">Dokumente</Link></li>
              <li><Link href="/news" className="hover:text-brand-teal transition-colors">News</Link></li>
              <li><Link href="/kontakt" className="hover:text-brand-teal transition-colors">Kontakt</Link></li>
            </ul>
          </div>

          {/* Dokumente */}
          <div>
            <h4 className="text-sm font-semibold text-gray-900 mb-4">Dokumente</h4>
            <ul className="space-y-2 text-sm text-gray-600">
              <li><Link href="/dokumente#reglemente" className="hover:text-brand-teal transition-colors">Reglemente & Statuten</Link></li>
              <li><Link href="/dokumente#prospekte" className="hover:text-brand-teal transition-colors">Prospekte & Factsheets</Link></li>
              <li><Link href="/dokumente#reportings" className="hover:text-brand-teal transition-colors">Investoren-Reportings</Link></li>
              <li><Link href="/news#geschaeftsberichte" className="hover:text-brand-teal transition-colors">Geschäftsberichte</Link></li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="text-sm font-semibold text-gray-900 mb-4">Rechtliches</h4>
            <ul className="space-y-2 text-sm text-gray-600">
              <li><Link href="/impressum" className="hover:text-brand-teal transition-colors">Impressum</Link></li>
              <li><Link href="/datenschutz" className="hover:text-brand-teal transition-colors">Datenschutz</Link></li>
            </ul>
            <div className="mt-8">
              <p className="text-xs text-gray-400">
                © {new Date().getFullYear()} Terra Helvetica Anlagestiftung
              </p>
              <p className="text-xs text-gray-400 mt-1">Fotos: HAUSER IMAGING</p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
