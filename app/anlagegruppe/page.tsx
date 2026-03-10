import Image from 'next/image'
import Link from 'next/link'
import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Anlagegruppe | Terra Helvetica Anlagestiftung',
}

const stammdaten = [
  ['Name der Anlagegruppe', 'Wohnen Schweiz'],
  ['Region', 'Schweiz'],
  ['KGAST Immo-Index', 'Immobilien im Bestand – Bezahlbares Wohnen'],
  ['Lancierung', '2019'],
  ['Mindestanlage', 'CHF 500\'000'],
  ['Ausschüttung', 'Jährlich'],
  ['Zeichnungsfenster', 'Offen für neue Zeichnungen'],
  ['Handelsplatz', 'Ausserbörslich'],
]

export default function AnlagebgruppePage() {
  return (
    <>
      <div className="pt-32 pb-16 px-8 md:px-16 max-w-7xl mx-auto">
        <p className="text-xs font-semibold tracking-widest uppercase mb-3" style={{color:'#2C7873'}}>ANLAGEGRUPPE</p>
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Anlageziele und Fokus</h1>
        <p className="text-xl text-gray-500">Wir schaffen Mehrwert – mit ganzheitlichem und aktivem Management.</p>
      </div>

      <section className="pb-20 px-8 md:px-16 max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-16">
          <div>
            <p className="text-gray-700 leading-relaxed text-lg mb-6">
              Wir investieren in Bestandsliegenschaften mit nachhaltigen Ertragsperspektiven oder aussichtsreichem Entwicklungspotenzial und ergänzen das Portfolio mit Neubau- und Entwicklungsprojekten. Unser Fokus richtet sich unter Beachtung einer angemessenen Risikoverteilung auf direkt gehaltene Liegenschaften in der Schweiz, die das Angebot an bezahlbarem Wohnraum stärken.
            </p>
            <p className="text-gray-700 leading-relaxed">
              Mit der gezielten Differenzierung von Regionen, Lagen und Nutzungsarten sorgen wir für eine ausgewogene Diversifikation.
            </p>
          </div>
          <div className="relative rounded-2xl overflow-hidden h-72">
            <Image src="/images/building.jpg" alt="Liegenschaft" fill className="object-cover" />
          </div>
        </div>
      </section>

      <section className="py-24" style={{background:'#2C7873'}}>
        <div className="max-w-7xl mx-auto px-8 md:px-16">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl font-bold text-white mb-1">Anlagegruppe</h2>
              <h3 className="text-2xl font-bold text-white/80 mb-6">«Wohnen Schweiz»</h3>
              <p className="text-white/80 leading-relaxed mb-8">
                Die Anlagegruppe «Wohnen Schweiz» mit neuwertigen und nachhaltigen Liegenschaften fokussiert auf bezahlbares Wohnen. Sie bringt nicht nur Mehrwert für die Investoren, sondern stärkt auch den sozialen Gedanken.
              </p>
              <Link href="/portfolio" className="inline-block px-6 py-3 rounded-full border-2 border-white text-white text-sm font-medium hover:bg-white hover:text-teal-700 transition-all">
                Portfolio ansehen
              </Link>
            </div>
            <div>
              <h4 className="text-lg font-semibold text-white mb-6">Portfolio auf einen Blick</h4>
              <div className="grid grid-cols-2 gap-4">
                {[['25+','Liegenschaften'],['400+','Wohnungen'],['CHF 120M+','Portfoliowert'],['9','Kantone']].map(([v,l]) => (
                  <div key={l} className="bg-white/10 rounded-xl p-5">
                    <div className="text-3xl font-bold text-white">{v}</div>
                    <div className="text-sm text-white/70 mt-1">{l}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-8 md:px-16">
          <h2 className="text-2xl font-semibold text-gray-900 mb-10">Stammdaten der Anlagegruppe</h2>
          <div className="rounded-2xl overflow-hidden border border-gray-100">
            {stammdaten.map(([label, value], i) => (
              <div key={label} className={`grid grid-cols-2 gap-4 px-8 py-5 ${i%2===0?'bg-white':'bg-gray-50'} border-b border-gray-100 last:border-0`}>
                <span className="text-sm text-gray-500">{label}</span>
                <span className="text-sm text-gray-900 font-semibold">{value}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-8 md:px-16">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <p className="text-xs font-semibold tracking-widest uppercase mb-3 text-gray-400">GEBÜHRENMODELL 23</p>
              <h2 className="text-3xl font-semibold text-gray-900 mb-6">Transparent. Fair. Begrenzt.</h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                Das Gebührenmodell 23 der Terra Helvetica Anlagestiftung setzt auf vollständige Transparenz. Anstelle einer unbegrenzten Managementgebühr tritt ein gestuftes und begrenztes Geschäftsführungshonorar.
              </p>
              <Link href="/dokumente" className="mt-6 inline-block px-6 py-3 rounded-full text-white text-sm font-medium" style={{background:'#2C7873'}}>
                Gebührenmodell herunterladen
              </Link>
            </div>
            <div className="bg-white rounded-2xl p-10 shadow-sm">
              <div className="text-center mb-6">
                <span className="text-5xl font-bold" style={{color:'#2C7873'}}>23</span>
                <p className="text-gray-500 text-sm mt-1">Gebührenmodell</p>
              </div>
              <ul className="space-y-3 text-sm text-gray-700">
                {['Keine Managementgebühr','Gestuftes Geschäftsführungshonorar','Begrenzt auf effektive Kosten','Vollständige Transparenz','Im Interesse der Versicherten'].map(item => (
                  <li key={item} className="flex items-center gap-3">
                    <span className="w-5 h-5 rounded-full flex items-center justify-center text-white text-xs flex-shrink-0" style={{background:'#2C7873'}}>✓</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
