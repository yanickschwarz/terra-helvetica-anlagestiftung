import Image from 'next/image'
import { Metadata } from 'next'
import { supabase } from '@/lib/supabase'

export const metadata: Metadata = { title: 'Portfolio | Terra Helvetica Anlagestiftung' }

const defaultProperties = [
  { id: '1', name: 'St. Gallen', canton: 'SG', apartments: 32, construction_year: '2019', image_url: '/images/property-stgallen.jpg' },
  { id: '2', name: 'Widen', canton: 'AG', apartments: null, construction_year: null, image_url: '/images/property-widen.jpg' },
  { id: '3', name: 'Gudo', canton: 'TI', apartments: null, construction_year: null, image_url: '/images/property-gudo.jpg' },
  { id: '4', name: 'Buchs', canton: 'SG', apartments: 9, commercial_units: 1, construction_year: '1964 (2019 saniert)', image_url: '/images/property-buchs.jpg' },
  { id: '5', name: 'Herisau', canton: 'AR', apartments: 11, commercial_units: 2, construction_year: '1820 (2021 totalsaniert)', image_url: '/images/property-herisau.jpg' },
  { id: '6', name: 'Kradolf', canton: 'TG', apartments: 21, construction_year: '2016', image_url: '/images/property-kradolf.jpg' },
  { id: '7', name: 'Lichtensteig', canton: 'SG', apartments: 23, construction_year: '2022', image_url: '/images/property-lichtensteig.jpg' },
  { id: '8', name: 'Langendorf', canton: 'SO', apartments: 13, construction_year: '1879 (2021 kernsaniert)', image_url: '/images/property-langendorf.jpg' },
  { id: '9', name: 'Lütisburg', canton: 'SG', apartments: 24, construction_year: '2015', image_url: '/images/property-lutisburg.jpg' },
  { id: '10', name: 'Ormalingen', canton: 'BL', apartments: 19, construction_year: '1973 (2022 saniert)', image_url: '/images/property-ormalingen.jpg' },
  { id: '11', name: 'Pambio-Noranco', canton: 'TI', apartments: 9, commercial_units: 3, construction_year: '2008', image_url: '/images/building.jpg' },
  { id: '12', name: 'Othmarsingen', canton: 'AG', apartments: 12, construction_year: '2020', image_url: '/images/building.jpg' },
  { id: '13', name: 'Olten', canton: 'SO', apartments: null, construction_year: null, image_url: '/images/building.jpg' },
  { id: '14', name: 'Schaffhausen', canton: 'SH', apartments: 1, commercial_units: 9, construction_year: '1926 (2020/2022 saniert)', image_url: '/images/building.jpg' },
  { id: '15', name: 'Sissach', canton: 'BL', apartments: 11, commercial_units: 8, construction_year: '1991', image_url: '/images/building.jpg' },
  { id: '16', name: 'Thalwil', canton: 'ZH', apartments: 11, commercial_units: 3, construction_year: '1880 (2012 totalsaniert)', image_url: '/images/property-thalwil.jpg' },
  { id: '17', name: 'Unterentfelden', canton: 'AG', apartments: 38, construction_year: '2022', image_url: '/images/building.jpg' },
  { id: '18', name: 'Rümligen', canton: 'BE', apartments: null, construction_year: null, image_url: '/images/building.jpg' },
  { id: '19', name: 'Salez', canton: 'SG', apartments: null, construction_year: null, image_url: '/images/building.jpg' },
]

async function getProperties() {
  const { data } = await supabase.from('portfolio_properties').select('*').order('sort_order')
  return data && data.length > 0 ? data : defaultProperties
}

export default async function PortfolioPage() {
  const properties = await getProperties()

  return (
    <>
      <div className="pt-32 pb-16 px-8 md:px-16 max-w-7xl mx-auto">
        <p className="text-xs font-semibold tracking-widest uppercase mb-3" style={{color:'#2C7873'}}>ANLAGEGRUPPE WOHNEN SCHWEIZ</p>
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Portfolio</h1>
        <p className="text-xl text-gray-500 max-w-2xl">Unsere Liegenschaften verteilen sich über die ganze Schweiz und setzen den Fokus auf nachhaltiges, bezahlbares Wohnen.</p>
      </div>

      <section className="pb-24 px-8 md:px-16 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {(properties as any[]).map((property) => (
            <div key={property.id} className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow border border-gray-100 group">
              <div className="relative h-48 overflow-hidden">
                <Image
                  src={property.image_url || '/images/building.jpg'}
                  alt={property.name}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm text-xs font-semibold px-2 py-1 rounded-full" style={{color:'#2C7873'}}>
                  {property.canton}
                </div>
              </div>
              <div className="p-5">
                <h3 className="font-semibold text-gray-900 text-lg mb-3">{property.name}</h3>
                <div className="space-y-1 text-xs text-gray-500">
                  {property.apartments && (
                    <p>Anzahl Wohnungen: <span className="text-gray-700 font-medium">{property.apartments}</span></p>
                  )}
                  {property.commercial_units && (
                    <p>Anzahl Gewerbe: <span className="text-gray-700 font-medium">{property.commercial_units}</span></p>
                  )}
                  {property.construction_year && (
                    <p>Baujahr: <span className="text-gray-700 font-medium">{property.construction_year}</span></p>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="py-16 text-center" style={{background:'#2C7873'}}>
        <div className="max-w-7xl mx-auto px-8">
          <h2 className="text-2xl font-bold text-white mb-4">Interesse an einer Zeichnung?</h2>
          <p className="text-white/80 mb-8">Wir freuen uns auf Ihre Kontaktaufnahme.</p>
          <a href="/kontakt" className="inline-block px-8 py-3 bg-white rounded-full text-sm font-medium hover:bg-gray-50 transition-colors" style={{color:'#2C7873'}}>
            Kontakt aufnehmen
          </a>
        </div>
      </section>
    </>
  )
}
