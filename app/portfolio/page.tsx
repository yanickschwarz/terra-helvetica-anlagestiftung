import Image from 'next/image'
import { createClient } from '@supabase/supabase-js'
import type { Metadata } from 'next'

export const metadata: Metadata = { title: 'Portfolio' }

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
)

const FALLBACK_PROPERTIES = [
  { id:'1', name:'Widen', location:'Widen', canton:'AG', image_url:'/images/property-widen.jpg' },
  { id:'2', name:'Thalwil', location:'Thalwil', canton:'ZH', image_url:'/images/property-thalwil.jpg' },
  { id:'3', name:'St. Gallen', location:'St. Gallen', canton:'SG', image_url:'/images/property-stgallen.jpg' },
  { id:'4', name:'Ormalingen', location:'Ormalingen', canton:'BL', image_url:'/images/property-ormalingen.jpg' },
  { id:'5', name:'Lutisburg', location:'Lutisburg', canton:'SG', image_url:'/images/property-lutisburg.jpg' },
  { id:'6', name:'Lichtensteig', location:'Lichtensteig', canton:'SG', image_url:'/images/property-lichtensteig.jpg' },
  { id:'7', name:'Langendorf', location:'Langendorf', canton:'SO', image_url:'/images/property-langendorf.jpg' },
  { id:'8', name:'Kradolf', location:'Kradolf', canton:'TG', image_url:'/images/property-kradolf.jpg' },
  { id:'9', name:'Herisau', location:'Herisau', canton:'AR', image_url:'/images/property-herisau.jpg' },
  { id:'10', name:'Gudo', location:'Gudo', canton:'TI', image_url:'/images/property-gudo.jpg' },
  { id:'11', name:'Buchs', location:'Buchs', canton:'SG', image_url:'/images/property-buchs.jpg' },
]

export default async function PortfolioPage() {
  const { data } = await supabase.from('properties').select('*').order('sort_order')
  const properties = (data && data.length > 0) ? data : FALLBACK_PROPERTIES

  return (
    <>
      {/* Header */}
      <section className="py-20 md:py-28 bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-8 md:px-16">
          <p className="text-xs font-semibold tracking-[0.2em] uppercase text-gray-400 mb-4">
            ANLAGEGRUPPE «WOHNEN SCHWEIZ»
          </p>
          <h1 className="text-4xl md:text-5xl font-bold mb-6" style={{ color: '#1a1a1a' }}>
            Portfolio
          </h1>
          <p className="text-lg text-gray-500 font-light max-w-2xl">
            Unsere Liegenschaften in der ganzen Schweiz – nachhaltig, neuwert und bezahlbar.
          </p>
        </div>
      </section>

      {/* Grid */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-8 md:px-16">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {properties.map((p: any) => (
              <div key={p.id} className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 group hover:shadow-md transition-shadow">
                <div className="relative h-56 overflow-hidden">
                  {p.image_url ? (
                    <Image
                      src={p.image_url}
                      alt={p.name}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    />
                  ) : (
                    <div className="w-full h-full bg-gray-200 flex items-center justify-center">
                      <span className="text-gray-400 text-sm">Kein Bild</span>
                    </div>
                  )}
                </div>
                <div className="p-6">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-semibold text-gray-900 text-lg">{p.name}</h3>
                    {p.canton && (
                      <span className="text-xs font-medium px-2.5 py-1 rounded-full" style={{ background: 'rgba(44,120,115,0.1)', color: '#2C7873' }}>
                        {p.canton}
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-gray-500">{p.location}</p>
                  {p.description && (
                    <p className="text-sm text-gray-600 mt-3 leading-relaxed">{p.description}</p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
