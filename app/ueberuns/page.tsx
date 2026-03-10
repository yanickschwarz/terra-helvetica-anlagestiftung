import Image from 'next/image'
import type { Metadata } from 'next'

export const metadata: Metadata = { title: 'Über uns' }

const TEAM = [
  {
    name: 'Danny Schlumpf',
    role: 'Geschäftsführer',
    phone: '+41 44 456 30 67',
    email: 'danny.schlumpf@terrahelvetica-anlagestiftung.ch',
    image: '/images/team-schlatter.png',
  },
]

const STIFTUNGSRAT = [
  {
    name: 'Dr. Thomas Bergmann',
    role: 'Präsident Stiftungsrat',
    image: '/images/team-schlatter.png',
    bio: 'Dr. Thomas Bergmann war einer der sechs Eigentümer und Gesellschafter der Infrareal-Gruppe. Er ist Mitbesitzer und Verwaltungsratspräsident der Firma Palisis AG sowie Verwaltungsrat der Firmen Benninger Immobilien AG, Benninger Guss AG und Candoria Holding AG.',
  },
  {
    name: 'Peter Graf',
    role: 'Vizepräsident Stiftungsrat',
    image: '/images/team-graf.png',
    bio: 'Peter Graf verfügt über langjährige Erfahrung im Bereich Vorsorge und Immobilien.',
  },
  {
    name: 'Markus Oehler',
    role: 'Stiftungsrat',
    image: '/images/team-oehler.png',
    bio: 'Markus Oehler bringt fundiertes Wissen aus dem Finanz- und Immobiliensektor mit.',
  },
]

const PARTNERS = [
  { name: 'Partner 1', image: '/images/team-partner1.jpg' },
  { name: 'Partner 2', image: '/images/team-partner2.jpg' },
  { name: 'Partner 3', image: '/images/team-partner3.png' },
]

export default function UeberUnsPage() {
  return (
    <>
      {/* Header */}
      <section className="py-20 md:py-28 bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-8 md:px-16">
          <p className="text-xs font-semibold tracking-[0.2em] uppercase text-gray-400 mb-4">ÜBER UNS</p>
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Terra Helvetica Anlagestiftung</h1>
          <p className="text-lg text-gray-500 font-light max-w-2xl">
            Fairplay – im Interesse der Versicherten.
          </p>
        </div>
      </section>

      {/* Fairplay section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-8 md:px-16">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl font-bold mb-6" style={{ color: '#2C7873' }}>Fairplay</h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                Die Terra Helvetica Anlagestiftung wurde mit dem Ziel gegründet, Pensionskassen
                eine transparente, faire und nachhaltige Anlagemöglichkeit im Bereich Immobilien zu bieten.
              </p>
              <p className="text-gray-600 leading-relaxed">
                Unser Gebührenmodell 23 stellt sicher, dass die Kosten der Vermögensverwaltung
                direkt mit dem Aufwand zusammenhängen – und nicht linear mit dem verwalteten Vermögen steigen.
              </p>
            </div>
            <div className="relative h-80 rounded-2xl overflow-hidden">
              <Image src="/images/building.jpg" alt="Gebäude" fill className="object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section id="team" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-8 md:px-16">
          <p className="text-xs font-semibold tracking-[0.2em] uppercase text-gray-400 mb-2">TERRA HELVETICA ANLAGESTIFTUNG</p>
          <h2 className="text-3xl font-bold text-gray-900 mb-14">Das Team</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 mb-20">
            {TEAM.map((member) => (
              <div key={member.name} className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100">
                <div className="relative h-64 bg-gray-100">
                  <Image src={member.image} alt={member.name} fill className="object-cover object-top" />
                </div>
                <div className="p-6">
                  <h3 className="font-semibold text-gray-900 text-lg">{member.name}</h3>
                  <p className="text-sm font-medium mb-3" style={{ color: '#2C7873' }}>{member.role}</p>
                  <p className="text-sm text-gray-500">{member.phone}</p>
                  <a href={`mailto:${member.email}`} className="text-sm text-gray-500 hover:text-[#2C7873] break-all">{member.email}</a>
                </div>
              </div>
            ))}
          </div>

          {/* Erfahrene Partner */}
          <h2 className="text-2xl font-bold text-gray-900 mb-10">Erfahrene Partner</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {PARTNERS.map((p, i) => (
              <div key={i} className="relative h-64 rounded-2xl overflow-hidden bg-gray-200">
                <Image src={p.image} alt={p.name} fill className="object-cover" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stiftungsrat */}
      <section id="stiftungsrat" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-8 md:px-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-14">Der Stiftungsrat</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
            {STIFTUNGSRAT.map((member) => (
              <div key={member.name} className="bg-gray-50 rounded-2xl overflow-hidden border border-gray-100">
                <div className="relative h-64 bg-gray-200">
                  <Image src={member.image} alt={member.name} fill className="object-cover object-top" />
                </div>
                <div className="p-6">
                  <h3 className="font-semibold text-gray-900 text-lg mb-1">{member.name}</h3>
                  <p className="text-sm font-medium mb-4" style={{ color: '#2C7873' }}>{member.role}</p>
                  <p className="text-sm text-gray-600 leading-relaxed">{member.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
