import { createClient } from '@supabase/supabase-js'
import type { Metadata } from 'next'

export const metadata: Metadata = { title: 'Dokumente' }

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
)

const FALLBACK_DOCS = [
  { id:'1', title:'Jahresbericht 2023', category:'Jahresberichte', year: 2023, file_url:'#' },
  { id:'2', title:'Halbjahresbericht 2023', category:'Halbjahresberichte', year: 2023, file_url:'#' },
  { id:'3', title:'Statuten', category:'Rechtliche Dokumente', year: null, file_url:'#' },
  { id:'4', title:'Anlagereglement', category:'Rechtliche Dokumente', year: null, file_url:'#' },
  { id:'5', title:'Prospekt Wohnen Schweiz', category:'Prospekte', year: null, file_url:'#' },
]

function PDFIcon() {
  return (
    <svg className="w-5 h-5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
    </svg>
  )
}

export default async function DokumentePage() {
  const { data } = await supabase.from('documents').select('*').order('sort_order')
  const documents = (data && data.length > 0) ? data : FALLBACK_DOCS

  const categories = [...new Set(documents.map((d: any) => d.category))]

  return (
    <>
      <section className="py-20 md:py-28 bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-8 md:px-16">
          <p className="text-xs font-semibold tracking-[0.2em] uppercase text-gray-400 mb-4">TERRA HELVETICA</p>
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Dokumente</h1>
          <p className="text-lg text-gray-500 font-light">
            Alle relevanten Dokumente der Terra Helvetica Anlagestiftung zum Download.
          </p>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-8 md:px-16 space-y-16">
          {categories.map((cat) => {
            const catDocs = documents.filter((d: any) => d.category === cat)
            return (
              <div key={cat as string}>
                <h2 className="text-xl font-bold text-gray-900 mb-6 pb-4 border-b border-gray-200">
                  {cat as string}
                </h2>
                <div className="space-y-3">
                  {catDocs.map((doc: any) => (
                    <a
                      key={doc.id}
                      href={doc.file_url || '#'}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-4 bg-white rounded-xl px-6 py-4 border border-gray-100 hover:border-[#2C7873] hover:shadow-sm transition-all group"
                    >
                      <span className="text-gray-400 group-hover:text-[#2C7873] transition-colors">
                        <PDFIcon />
                      </span>
                      <div className="flex-1">
                        <span className="text-sm font-medium text-gray-900">{doc.title}</span>
                        {doc.year && <span className="text-xs text-gray-400 ml-3">{doc.year}</span>}
                      </div>
                      <span className="text-xs font-medium px-3 py-1 rounded-full" style={{ background: 'rgba(44,120,115,0.1)', color: '#2C7873' }}>
                        PDF
                      </span>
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
