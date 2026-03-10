import Image from 'next/image'
import Link from 'next/link'
import type { Metadata } from 'next'

export const metadata: Metadata = { title: 'Anlagegruppe' }

const STAMMDATEN = [
  { label: 'Name der Anlagegruppe', value: 'Wohnen Schweiz' },
  { label: 'Region', value: 'Schweiz' },
  { label: 'KGAST Immo-Index', value: 'Immobilien im Bestand – Bezahlbares Wohnen' },
  { label: 'Benchmark', value: 'Strategie' },
  { label: 'Administration', value: 'Geschäftsführung' },
  { label: 'Liegenschaftsverwaltung', value: 'Geschäftsführung' },
  { label: 'Revisionsstelle', value: 'BDO AG' },
  { label: 'Depotbank', value: 'Lienhardt & Partner Privatbank Zürich AG' },
  { label: 'Schätzungsexperte', value: 'IAZI AG' },
  { label: 'Rechtsform', value: 'Anlagegruppe gemäss BVV2' },
  { label: 'Jahresabschluss', value: '31. Dezember' },
  { label: 'Erstzeichnung', value: '31. März 2020' },
  { label: 'Mindestzeichnung', value: 'CHF 100\'000' },
  { label: 'Ausgabe', value: 'Quartalsmässig' },
  { label: 'Rücknahme', value: 'Quartalsmässig' },
  { label: 'Ausschüttung', value: 'Einmal jährlich' },
  { label: 'Gebührenmodell', value: 'Modell 23' },
  { label: 'Managementgebühr', value: 'Keine' },
  { label: 'Geschäftsführungshonorar', value: 'Gestuft und begrenzt' },
]

export default function AnlagegrupePage() {
  return (
    <>
      {/* Page Header */}
      <section className="py-20 md:py-28 bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-8 md:px-16">
          <p className="text-xs font-semibold tracking-[0.2em] uppercase text-gray-400 mb-4">
            ANLAGEGRUPPE
          </p>
          <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-8" style={{ color: '#1a1a1a' }}>
            Anlageziele und Fokus
          </h1>
          <p className="text-lg md:text-xl text-gray-500 font-light max-w-2xl leading-relaxed">
            Wir schaffen Mehrwert – mit ganzheitlichem und aktivem Management.
          </p>
        </div>
      </section>

      {/* Main content */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-8 md:px-16">
          <div className="grid md:grid-cols-2 gap-16 items-center mb-24">
            <div>
              <p className="text-gray-600 text-base leading-relaxed mb-6">
                Wir investieren in Bestandsliegenschaften mit nachhaltigen Ertragsperspektiven
                oder aussichtsreichem Entwicklungspotenzial und ergänzen das Portfolio mit
                Neubau- und Entwicklungsprojekten.
              </p>
              <p className="text-gray-600 text-base leading-relaxed">
                Unser Fokus richtet sich unter Beachtung einer angemessenen Risikoverteilung auf
                direkt gehaltene Liegenschaften in der Schweiz, die das Angebot an bezahlbarem
                Wohnraum stärken. Mit der gezielten Differenzierung von Regionen, Lagen und
                Nutzungsarten sorgen wir für eine ausgewogene Diversifikation.
              </p>
            </div>
            <div className="relative h-80 rounded-2xl overflow-hidden">
              <Image src="/images/building.jpg" alt="Liegenschaft" fill className="object-cover" />
            </div>
          </div>

          {/* Wohnen Schweiz Teaser */}
          <div className="rounded-2xl overflow-hidden" style={{ background: '#2C7873' }}>
            <div className="grid md:grid-cols-2">
              <div className="p-12 md:p-16 flex flex-col justify-center">
                <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Wohnen Schweiz</h2>
                <p className="text-white/80 leading-relaxed mb-8 text-base">
                  Die Anlagegruppe Wohnen Schweiz mit neuwertigen und nachhaltigen
                  Liegenschaften fokussiert auf bezahlbares Wohnen. Sie bringt nicht nur
                  Mehrwert für die Investoren, sondern stärkt auch den sozialen Gedanken.
                </p>
                <Link
                  href="/portfolio"
                  className="inline-block self-start px-6 py-3 rounded-full border-2 border-white text-white text-sm font-medium hover:bg-white hover:text-[#2C7873] transition-all"
                >
                  Zum Portfolio
                </Link>
              </div>
              <div className="relative min-h-72">
                <Image src="/images/mountain-wide.png" alt="Schweizer Alpen" fill className="object-cover object-center" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-8 md:px-16 text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-14">
            Unser Portfolio «Wohnen Schweiz» auf einen Blick
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
            {[
              { value: '25+', label: 'Liegenschaften' },
              { value: '400+', label: 'Wohnungen' },
              { value: '9', label: 'Kantone' },
              { value: '2019', label: 'Gründungsjahr' },
            ].map((s) => (
              <div key={s.label} className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
                <div className="text-4xl font-bold mb-2" style={{ color: '#2C7873' }}>{s.value}</div>
                <div className="text-sm text-gray-500">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stammdaten Table */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-8 md:px-16">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-12">
            Stammdaten der Anlagegruppe
          </h2>
          <div className="border border-gray-200 rounded-2xl overflow-hidden">
            <table className="w-full">
              <tbody>
                {STAMMDATEN.map((row, i) => (
                  <tr key={row.label} className={i % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                    <td className="px-6 py-4 text-sm font-medium text-gray-500 w-1/2 border-b border-gray-100">
                      {row.label}
                    </td>
                    <td className="px-6 py-4 text-sm font-semibold text-gray-900 border-b border-gray-100">
                      {row.value}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </>
  )
}
