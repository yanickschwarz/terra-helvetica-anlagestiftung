import { Metadata } from 'next'
import { supabase } from '@/lib/supabase'

export const metadata: Metadata = { title: 'Dokumente | Terra Helvetica Anlagestiftung' }

const defaultDocuments = [
  { id: '1', category: 'Reglemente & Statuten', title: 'Organisationsreglement', file_url: '#', language: 'DE', year: 2024 },
  { id: '2', category: 'Reglemente & Statuten', title: 'Stiftungsreglement', file_url: '#', language: 'DE', year: 2024 },
  { id: '3', category: 'Reglemente & Statuten', title: 'Vergütungsreglement', file_url: '#', language: 'DE', year: 2024 },
  { id: '4', category: 'Reglemente & Statuten', title: 'Statuten', file_url: '#', language: 'DE', year: 2024 },
  { id: '5', category: 'Reglemente & Statuten', title: 'Anlagerichtlinien «Wohnen Schweiz»', file_url: '#', language: 'DE', year: 2024 },
  { id: '6', category: 'Reglemente & Statuten', title: 'Gebühren- und Kostenreglement', file_url: '#', language: 'DE', year: 2024 },
  { id: '7', category: 'Prospekte & Broschüren', title: 'Prospekt', file_url: '#', language: 'DE', year: 2024 },
  { id: '8', category: 'Prospekte & Broschüren', title: 'Factsheet', file_url: '#', language: 'DE', year: 2024 },
  { id: '9', category: 'Prospekte & Broschüren', title: 'Reporting Energie und Emissionen 2024', file_url: '#', language: 'DE', year: 2024 },
  { id: '10', category: 'Prospekte & Broschüren', title: 'Gebührenmodell 23', file_url: '#', language: 'DE', year: 2024 },
  { id: '11', category: 'Prospekte & Broschüren', title: 'Factsheet', file_url: '#', language: 'FR', year: 2024 },
  { id: '12', category: 'Prospekte & Broschüren', title: 'Strategie & Forces', file_url: '#', language: 'FR', year: 2024 },
  { id: '13', category: 'Prospekte & Broschüren', title: 'Modèle de frais 23', file_url: '#', language: 'FR', year: 2024 },
]

async function getDocuments() {
  const { data } = await supabase.from('documents').select('*').order('category').order('sort_order')
  return data && data.length > 0 ? data : defaultDocuments
}

const categories = ['Reglemente & Statuten', 'Prospekte & Broschüren', 'Investoren-Reportings', 'Geschäftsberichte', 'ESG-Reporting', 'Newsletter']

export default async function DokumentePage() {
  const documents = await getDocuments()
  
  const grouped = categories.reduce((acc: any, cat) => {
    const docs = (documents as any[]).filter(d => d.category === cat || d.category?.includes(cat.split(' ')[0]))
    if (docs.length > 0) acc[cat] = docs
    return acc
  }, {})

  // Fallback grouping
  const allCats = [...new Set((documents as any[]).map(d => d.category))] as string[]

  return (
    <>
      <div className="pt-32 pb-16 px-8 md:px-16 max-w-7xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Dokumente</h1>
        <p className="text-xl text-gray-500">Hier finden Sie wichtige Unterlagen, Merkblätter und Formulare.</p>
      </div>

      <section className="pb-24 px-8 md:px-16 max-w-7xl mx-auto">
        <div className="space-y-12">
          {allCats.map(category => {
            const docs = (documents as any[]).filter(d => d.category === category)
            if (!docs.length) return null
            return (
              <div key={category} id={category.toLowerCase().replace(/\s/g, '-')}>
                <h2 className="text-xl font-semibold text-gray-900 mb-6 pb-3 border-b-2 border-gray-100" style={{borderColor:'#2C7873'}}>
                  {category}
                </h2>
                <div className="space-y-2">
                  {docs.map((doc: any) => (
                    <a
                      key={doc.id}
                      href={doc.file_url || '#'}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between p-4 rounded-xl bg-gray-50 hover:bg-gray-100 transition-colors group"
                    >
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0" style={{background:'#2C7873'}}>
                          <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                          </svg>
                        </div>
                        <div>
                          <span className="text-sm font-medium text-gray-900">{doc.title}</span>
                          {doc.year && <span className="text-xs text-gray-400 ml-2">({doc.year})</span>}
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        {doc.language && (
                          <span className="text-xs px-2 py-1 rounded-full bg-gray-200 text-gray-600 font-medium">{doc.language}</span>
                        )}
                        <svg className="w-4 h-4 text-gray-400 group-hover:text-brand-teal transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                        </svg>
                      </div>
                    </a>
                  ))}
                </div>
              </div>
            )
          })}
        </div>
      </section>
    </>
  )
}
