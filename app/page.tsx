import Image from 'next/image'
import Link from 'next/link'
import { supabase } from '@/lib/supabase'

async function getMemberships() {
  const { data } = await supabase.from('memberships').select('*').order('sort_order')
  return data || []
}

export default async function HomePage() {
  const memberships = await getMemberships()

  return (
    <>
      {/* HERO */}
      <section className="relative min-h-screen flex flex-col">
        <div className="relative flex-1 overflow-hidden" style={{ minHeight: '80vh' }}>
          <Image
            src="/images/hero-mountain.png"
            alt="Terra Helvetica - Alpen"
            fill
            className="object-cover object-center"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-white/10 to-white/30" />
          
          {/* Hero Text - bottom left */}
          <div className="absolute bottom-0 left-0 right-0 pb-12 px-8 md:px-16">
            <h1 className="text-3xl md:text-5xl font-bold max-w-2xl leading-tight" style={{ color: '#2C7873' }}>
              Die nachhaltige Anlagestiftung für bezahlbaren Wohnraum.
            </h1>
          </div>

          {/* Badge - bottom right */}
          <div className="absolute bottom-12 right-8 md:right-16">
            <span className="px-5 py-2.5 rounded-full text-sm text-white font-medium" style={{ background: '#2C7873' }}>
              Offen für neue Zeichnungen
            </span>
          </div>
        </div>
      </section>

      {/* INTRO TEAL SECTION */}
      <section className="py-24" style={{ background: '#2C7873' }}>
        <div className="max-w-7xl mx-auto px-8 md:px-16">
          <p className="text-xs font-semibold tracking-widest uppercase text-white/60 mb-4">
            TERRA HELVETICA ANLAGESTIFTUNG
          </p>
          <div className="w-12 h-0.5 bg-white/40 mb-8" />
          <p className="text-xl md:text-2xl text-white leading-relaxed max-w-3xl font-light">
            Die Terra Helvetica Anlagestiftung investiert in nachhaltige Immobilienanlagen und setzt den Fokus auf bezahlbares Wohnen. Wir erzielen attraktive Renditen, die wir fair erwirtschaften. Wir arbeiten transparent und kostenbewusst – dank dem Gebührenmodell 23.
          </p>
        </div>
      </section>

      {/* MEMBERSHIPS */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-8 md:px-16">
          <h2 className="text-2xl font-semibold text-gray-900 mb-12">Unsere Mitgliedschaften</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-12 items-center">
            {memberships.length > 0 ? memberships.map((m: any) => (
              <div key={m.id} className="flex flex-col items-center gap-3">
                {m.logo_url && (
                  <a href={m.website_url || '#'} target="_blank" rel="noopener noreferrer">
                    <img src={m.logo_url} alt={m.name} className="h-16 w-auto object-contain grayscale hover:grayscale-0 transition-all" />
                  </a>
                )}
                <p className="text-xs text-gray-500 text-center">{m.name}</p>
              </div>
            )) : (
              <>
                {[
                  { name: 'Swiss Sustainable Real Estate Index', src: '/images/logo-ssrei.png' },
                  { name: 'Schweizerischer Pensionskassenverband', src: '/images/logo-asip.png' },
                  { name: 'Swiss Sustainable Finance', src: '/images/logo-ssf.png' },
                  { name: 'KGAST', src: '/images/logo-kgast.png' },
                ].map((m) => (
                  <div key={m.name} className="flex flex-col items-center gap-3">
                    <Image src={m.src} alt={m.name} width={120} height={60} className="h-14 w-auto object-contain grayscale hover:grayscale-0 transition-all" />
                    <p className="text-xs text-gray-500 text-center">{m.name}</p>
                  </div>
                ))}
              </>
            )}
          </div>
        </div>
      </section>

      {/* MOUNTAIN DIVIDER */}
      <section className="relative h-72 overflow-hidden">
        <Image src="/images/mountain-wide.png" alt="Alpen" fill className="object-cover object-bottom" />
      </section>

      {/* NO MANAGEMENT FEE SECTION */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-8 md:px-16">
          <div className="grid md:grid-cols-2 gap-16 items-start">
            <div>
              <h2 className="text-2xl md:text-3xl font-semibold leading-tight" style={{ color: '#2C7873' }}>
                Im Interesse unserer Kunden: Bei der Terra Helvetica Anlagestiftung gibt es keine Managementgebühr.
              </h2>
            </div>
            <div className="space-y-4 text-gray-600 leading-relaxed">
              <p>
                Für die Verwaltung der Vorsorgevermögen erhebt die Finanzindustrie Gebühren, die immer stärker in den Fokus der Öffentlichkeit rücken. Eine besonders gewichtige Gebühr ist die in der Branche übliche Managementgebühr.
              </p>
              <p>
                <strong className="text-gray-900">Sie steigt unbegrenzt linear zum verwalteten Vorsorgevermögen – obwohl mehr Vorsorgevermögen kaum mehr Verwaltungsaufwand bedeutet. Das ist nicht im Sinne der Versicherten.</strong>
              </p>
              <p>
                Deshalb gibt es bei der Terra Helvetica Anlagestiftung keine Managementgebühr. An ihre Stelle tritt ein Geschäftsführungshonorar, das gestuft und begrenzt ist. Es deckt lediglich die effektiven Kosten der Vermögensverwaltung ab – damit mehr für die Rente der Versicherten übrigbleibt.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ANLAGEGRUPPE TEASER */}
      <section className="relative overflow-hidden">
        <div className="grid md:grid-cols-2">
          <div className="py-24 px-8 md:px-16" style={{ background: '#2C7873' }}>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-2">Anlagegruppe</h2>
            <h3 className="text-2xl md:text-3xl font-bold text-white mb-6">«Wohnen Schweiz»</h3>
            <p className="text-white/80 mb-10 leading-relaxed max-w-md">
              Die Anlagegruppe «Wohnen Schweiz» mit neuwertigen und nachhaltigen Liegenschaften fokussiert auf bezahlbares Wohnen. Sie bringt nicht nur Mehrwert für die Investoren, sondern stärkt auch den sozialen Gedanken.
            </p>
            <Link
              href="/anlagegruppe"
              className="inline-block px-6 py-3 rounded-full border-2 border-white text-white text-sm font-medium hover:bg-white hover:text-brand-teal transition-all"
              style={{ '--brand-teal': '#2C7873' } as any}
            >
              Mehr erfahren
            </Link>
          </div>
          <div className="relative min-h-80">
            <Image src="/images/building.jpg" alt="Liegenschaft" fill className="object-cover" />
          </div>
        </div>
      </section>

      {/* PORTFOLIO STATS */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-8 md:px-16 text-center">
          <p className="text-xs font-semibold tracking-widest uppercase text-gray-400 mb-3">UNSER PORTFOLIO AUF EINEN BLICK</p>
          <h2 className="text-3xl font-bold text-gray-900 mb-16">«Wohnen Schweiz»</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { value: '25+', label: 'Liegenschaften' },
              { value: '400+', label: 'Wohnungen' },
              { value: '9', label: 'Kantone' },
              { value: '2019', label: 'Gründungsjahr' },
            ].map((stat) => (
              <div key={stat.label} className="bg-white rounded-2xl p-8 shadow-sm">
                <div className="text-4xl font-bold mb-2" style={{ color: '#2C7873' }}>{stat.value}</div>
                <div className="text-sm text-gray-500">{stat.label}</div>
              </div>
            ))}
          </div>
          <div className="mt-10">
            <Link href="/portfolio" className="inline-block px-8 py-3 rounded-full text-white text-sm font-medium transition-opacity hover:opacity-90" style={{ background: '#2C7873' }}>
              Alle Liegenschaften ansehen
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
