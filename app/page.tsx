import Image from 'next/image'
import Link from 'next/link'
import { createClient } from '@supabase/supabase-js'

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
)

async function getMemberships() {
  const { data } = await supabase.from('memberships').select('*').order('sort_order')
  return data || []
}

const FALLBACK_MEMBERSHIPS = [
  { id: '1', name: 'Swiss Sustainable Real Estate Index', logo_url: '/images/logo-ssrei.png', website_url: 'https://www.ssrei.ch' },
  { id: '2', name: 'Schweizerischer Pensionskassenverband (ASIP)', logo_url: '/images/logo-asip.png', website_url: 'https://www.asip.ch' },
  { id: '3', name: 'Swiss Sustainable Finance', logo_url: '/images/logo-ssf.png', website_url: 'https://www.sustainablefinance.ch' },
  { id: '4', name: 'KGAST', logo_url: '/images/logo-kgast.png', website_url: 'https://www.kgast.ch' },
]

export default async function HomePage() {
  const memberships = await getMemberships()
  const displayMemberships = memberships.length > 0 ? memberships : FALLBACK_MEMBERSHIPS

  return (
    <>
      {/* ─── HERO ─────────────────────────────────────────────── */}
      <section className="relative w-full overflow-hidden bg-white" style={{ minHeight: 'calc(100vh - 80px)' }}>
        {/* Mountain image — full width, centred, no fill so we can control aspect */}
        <div className="relative w-full" style={{ paddingBottom: '52%' }}>
          <Image
            src="/images/hero-mountain.png"
            alt="Schweizer Alpen – Terra Helvetica"
            fill
            priority
            className="object-cover object-center"
            sizes="100vw"
          />
          {/* very subtle white fade at bottom */}
          <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-b from-transparent to-white/60" />
        </div>

        {/* Hero text — sits below the mountain */}
        <div className="px-8 md:px-16 pb-10 pt-6 flex items-end justify-between">
          <h1
            className="text-3xl md:text-[2.6rem] lg:text-5xl font-bold leading-tight max-w-xl"
            style={{ color: '#2C7873' }}
          >
            Die nachhaltige Anlagestiftung für bezahlbaren Wohnraum.
          </h1>
          <div className="hidden md:block flex-shrink-0 ml-6">
            <span
              className="inline-block px-5 py-2.5 rounded-full text-sm text-white font-medium"
              style={{ background: '#2C7873' }}
            >
              Offen für neue Zeichnungen
            </span>
          </div>
        </div>
        {/* Mobile badge */}
        <div className="md:hidden px-8 pb-8">
          <span
            className="inline-block px-5 py-2.5 rounded-full text-sm text-white font-medium"
            style={{ background: '#2C7873' }}
          >
            Offen für neue Zeichnungen
          </span>
        </div>
      </section>

      {/* ─── TEAL INTRO ───────────────────────────────────────── */}
      <section className="py-20 md:py-28" style={{ background: '#2C7873' }}>
        <div className="max-w-7xl mx-auto px-8 md:px-16">
          <p className="text-xs font-semibold tracking-[0.2em] uppercase mb-4" style={{ color: 'rgba(255,255,255,0.55)' }}>
            TERRA HELVETICA ANLAGESTIFTUNG
          </p>
          <div className="w-10 h-px mb-8" style={{ background: 'rgba(255,255,255,0.35)' }} />
          <p className="text-xl md:text-2xl font-light leading-relaxed max-w-3xl" style={{ color: 'rgba(255,255,255,0.9)' }}>
            Die Terra Helvetica Anlagestiftung investiert in nachhaltige Immobilienanlagen und
            setzt den Fokus auf bezahlbares Wohnen. Wir erzielen attraktive Renditen, die wir
            fair erwirtschaften. Wir arbeiten transparent und kostenbewusst – dank dem
            Gebührenmodell 23.
          </p>
        </div>
      </section>

      {/* ─── MEMBERSHIPS ──────────────────────────────────────── */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-8 md:px-16">
          <h2 className="text-2xl md:text-3xl font-semibold text-gray-900 mb-14">
            Unsere Mitgliedschaften
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-10 items-center">
            {displayMemberships.map((m: any) => (
              <a
                key={m.id}
                href={m.website_url || '#'}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col items-center gap-4 group"
              >
                {m.logo_url && (
                  <img
                    src={m.logo_url}
                    alt={m.name}
                    className="h-14 w-auto max-w-[160px] object-contain grayscale group-hover:grayscale-0 transition-all duration-300"
                  />
                )}
                <p className="text-xs text-gray-400 text-center leading-snug">{m.name}</p>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ─── MOUNTAIN DIVIDER ─────────────────────────────────── */}
      <section className="relative overflow-hidden" style={{ height: '280px' }}>
        <Image
          src="/images/mountain-wide.png"
          alt="Schweizer Alpen"
          fill
          className="object-cover object-bottom"
          sizes="100vw"
        />
      </section>

      {/* ─── NO MANAGEMENT FEE ────────────────────────────────── */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-8 md:px-16">
          <div className="grid md:grid-cols-2 gap-16 items-start">
            <div>
              <h2 className="text-2xl md:text-3xl font-semibold leading-snug" style={{ color: '#2C7873' }}>
                Im Interesse unserer Kunden: Bei der Terra Helvetica Anlagestiftung gibt es keine Managementgebühr.
              </h2>
            </div>
            <div className="space-y-5 text-gray-600 text-base leading-relaxed">
              <p>
                Für die Verwaltung der Vorsorgevermögen erhebt die Finanzindustrie Gebühren, die immer stärker in den Fokus der Öffentlichkeit rücken. Eine besonders gewichtige Gebühr ist die in der Branche übliche Managementgebühr.
              </p>
              <p className="font-semibold text-gray-900">
                Sie steigt unbegrenzt linear zum verwalteten Vorsorgevermögen – obwohl mehr Vorsorgevermögen kaum mehr Verwaltungsaufwand bedeutet. Das ist nicht im Sinne der Versicherten.
              </p>
              <p>
                Deshalb gibt es bei der Terra Helvetica Anlagestiftung keine Managementgebühr. An ihre Stelle tritt ein Geschäftsführungshonorar, das gestuft und begrenzt ist. Es deckt lediglich die effektiven Kosten der Vermögensverwaltung ab – damit mehr für die Rente der Versicherten übrigbleibt.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ─── ANLAGEGRUPPE TEASER ──────────────────────────────── */}
      <section className="overflow-hidden">
        <div className="grid md:grid-cols-2">
          <div className="flex flex-col justify-center py-20 px-8 md:px-16" style={{ background: '#2C7873' }}>
            <h2 className="text-4xl md:text-5xl font-bold text-white leading-tight mb-1">
              Anlagegruppe
            </h2>
            <h3 className="text-3xl md:text-4xl font-bold text-white mb-7">
              «Wohnen Schweiz»
            </h3>
            <p className="text-white/80 leading-relaxed mb-10 max-w-sm text-base">
              Die Anlagegruppe «Wohnen Schweiz» mit neuwertigen und nachhaltigen
              Liegenschaften fokussiert auf bezahlbares Wohnen. Sie bringt nicht nur
              Mehrwert für die Investoren, sondern stärkt auch den sozialen Gedanken.
            </p>
            <div>
              <Link
                href="/anlagegruppe"
                className="inline-block px-7 py-3 rounded-full border-2 border-white text-white text-sm font-medium hover:bg-white transition-all duration-200"
                style={{ '--hover-color': '#2C7873' } as any}
                
                
              >
                Mehr erfahren
              </Link>
            </div>
          </div>
          <div className="relative min-h-[380px]">
            <Image
              src="/images/building.jpg"
              alt="Liegenschaft Terra Helvetica"
              fill
              className="object-cover"
              sizes="50vw"
            />
          </div>
        </div>
      </section>

      {/* ─── PORTFOLIO STATS ──────────────────────────────────── */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-8 md:px-16 text-center">
          <p className="text-xs font-semibold tracking-[0.18em] uppercase text-gray-400 mb-3">
            UNSER PORTFOLIO AUF EINEN BLICK
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-16">«Wohnen Schweiz»</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { value: '25+', label: 'Liegenschaften' },
              { value: '400+', label: 'Wohnungen' },
              { value: '9', label: 'Kantone' },
              { value: '2019', label: 'Gründungsjahr' },
            ].map((stat) => (
              <div key={stat.label} className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
                <div className="text-4xl md:text-5xl font-bold mb-2" style={{ color: '#2C7873' }}>
                  {stat.value}
                </div>
                <div className="text-sm text-gray-500 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
          <div className="mt-12">
            <Link
              href="/portfolio"
              className="inline-block px-8 py-3.5 rounded-full text-white text-sm font-medium transition-opacity hover:opacity-85"
              style={{ background: '#2C7873' }}
            >
              Alle Liegenschaften ansehen
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
