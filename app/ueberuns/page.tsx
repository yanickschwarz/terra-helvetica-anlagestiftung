import Image from 'next/image'
import { Metadata } from 'next'
import { supabase } from '@/lib/supabase'

export const metadata: Metadata = { title: 'Über uns | Terra Helvetica Anlagestiftung' }

const defaultTeam = [
  { id: '1', name: 'Christian Oehler', role: 'Portfoliomanager & stv. Geschäftsführer', type: 'team', email: 'christian.oehler@terrahelvetica-anlagestiftung.ch', phone: '+41 44 456 30 65', image_url: '/images/team-oehler.png' },
  { id: '2', name: 'Sandra Graf', role: 'Leiterin Vertrieb', type: 'team', email: 'sandra.graf@terrahelvetica-anlagestiftung.ch', phone: '+41 44 456 30 69', image_url: '/images/team-graf.png' },
]

const defaultStiftungsrat = [
  { id: '3', name: 'André Schlatter', role: 'Stiftungsrat', type: 'stiftungsrat', bio: 'Lic. iur. HSG André Schlatter erwarb im November 1992 sein Anwaltspatent. Er ist selbständiger Partner im Advokaturbüro Grand & Nisple in St. Gallen und ehemaliger Vizestadtpräsident von Amriswil. André Schlatter hat diverse KMU-Verwaltungsratsmandate inne und verfügt über breite Erfahrung im Bereich Immobilienrecht und Immobilientransaktionen.', image_url: '/images/team-schlatter.png' },
]

async function getTeamMembers() {
  const { data } = await supabase.from('team_members').select('*').order('sort_order')
  return data && data.length > 0 ? data : [...defaultTeam, ...defaultStiftungsrat]
}

export default async function UeberUnsPage() {
  const members = await getTeamMembers()
  const team = (members as any[]).filter(m => m.type === 'team')
  const stiftungsrat = (members as any[]).filter(m => m.type === 'stiftungsrat')
  const partners = (members as any[]).filter(m => m.type === 'partner')

  return (
    <>
      <div className="pt-32 pb-16 px-8 md:px-16 max-w-7xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">Fairplay</h1>
        <p className="text-xl text-gray-600 max-w-3xl leading-relaxed">
          Die Terra Helvetica Anlagestiftung setzt auf Nachhaltigkeit und Fairness. Wir investieren sorgfältig in nachhaltige Immobilienanlagen, die das Angebot an bezahlbarem Wohnraum stärken. Und wir nehmen die Interessen unserer Kunden ernst: Wir sind transparent, achten auf die Kosten und garantieren attraktive Gebühren. Weil wir überzeugt sind: Fairplay gewinnt.
        </p>
      </div>

      {/* Team */}
      <section id="team" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-8 md:px-16">
          <p className="text-xs font-semibold tracking-widest uppercase mb-8 text-gray-400">DAS TEAM</p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {team.map((member: any) => (
              <div key={member.id} className="bg-white rounded-2xl overflow-hidden shadow-sm">
                {member.image_url && (
                  <div className="relative h-72">
                    <Image src={member.image_url} alt={member.name} fill className="object-cover object-top" />
                  </div>
                )}
                <div className="p-6">
                  <h3 className="font-semibold text-gray-900 text-lg">{member.name}</h3>
                  <p className="text-sm text-gray-500 mb-4">{member.role}</p>
                  {member.phone && <p className="text-sm text-gray-600 mb-1">{member.phone}</p>}
                  {member.email && (
                    <a href={`mailto:${member.email}`} className="text-xs hover:underline break-all" style={{color:'#2C7873'}}>
                      {member.email}
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Partner */}
      {partners.length > 0 && (
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-8 md:px-16">
            <p className="text-xs font-semibold tracking-widest uppercase mb-8 text-gray-400">ERFAHRENE PARTNER</p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {partners.map((partner: any) => (
                <div key={partner.id} className="bg-gray-50 rounded-2xl overflow-hidden">
                  {partner.image_url && (
                    <div className="relative h-64">
                      <Image src={partner.image_url} alt={partner.name} fill className="object-cover object-top" />
                    </div>
                  )}
                  <div className="p-6">
                    <h3 className="font-semibold text-gray-900 text-lg">{partner.name}</h3>
                    <p className="text-sm text-gray-500 mb-3">{partner.role}</p>
                    {partner.bio && <p className="text-sm text-gray-600 leading-relaxed">{partner.bio}</p>}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Stiftungsrat */}
      <section id="stiftungsrat" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-8 md:px-16">
          <p className="text-xs font-semibold tracking-widest uppercase mb-8 text-gray-400">DER STIFTUNGSRAT</p>
          <div className="space-y-12">
            {stiftungsrat.map((member: any) => (
              <div key={member.id} className="grid md:grid-cols-3 gap-10 items-start pb-12 border-b border-gray-100 last:border-0">
                <div>
                  {member.image_url && (
                    <div className="relative w-48 h-48 rounded-2xl overflow-hidden mb-4">
                      <Image src={member.image_url} alt={member.name} fill className="object-cover object-top" />
                    </div>
                  )}
                  <h3 className="font-semibold text-gray-900 text-xl">{member.name}</h3>
                  <p className="text-sm text-gray-500 mt-1">{member.role}</p>
                </div>
                <div className="md:col-span-2">
                  {member.bio && <p className="text-gray-600 leading-relaxed">{member.bio}</p>}
                </div>
              </div>
            ))}
            {stiftungsrat.length === 0 && defaultStiftungsrat.map((member) => (
              <div key={member.id} className="grid md:grid-cols-3 gap-10 items-start pb-12 border-b border-gray-100 last:border-0">
                <div>
                  <div className="relative w-48 h-48 rounded-2xl overflow-hidden mb-4">
                    <Image src={member.image_url} alt={member.name} fill className="object-cover object-top" />
                  </div>
                  <h3 className="font-semibold text-gray-900 text-xl">{member.name}</h3>
                  <p className="text-sm text-gray-500 mt-1">{member.role}</p>
                </div>
                <div className="md:col-span-2">
                  <p className="text-gray-600 leading-relaxed">{member.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
