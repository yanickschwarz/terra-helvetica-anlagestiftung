import Link from 'next/link'
import Image from 'next/image'
import { createClient } from '@supabase/supabase-js'
import type { Metadata } from 'next'
import NewsletterForm from '@/components/NewsletterForm'

export const metadata: Metadata = { title: 'News' }

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
)

const FALLBACK = [
  { id:'1', title:'Jahresbericht 2023', slug:'jahresbericht-2023', category:'geschaeftsbericht', excerpt:'Der Jahresbericht 2023 der Terra Helvetica Anlagestiftung steht zum Download bereit.', published_at:'2024-04-01', image_url: null },
  { id:'2', title:'Neue Zeichnungsrunde eröffnet', slug:'neue-zeichnungsrunde-2024', category:'news', excerpt:'Die Terra Helvetica Anlagestiftung öffnet eine neue Zeichnungsrunde für qualifizierte Anleger.', published_at:'2024-03-15', image_url: null },
  { id:'3', title:'Nachhaltigkeitsbericht 2023', slug:'nachhaltigkeitsbericht-2023', category:'news', excerpt:'Unser aktueller Nachhaltigkeitsbericht zeigt die ESG-Performance unseres Portfolios.', published_at:'2024-02-01', image_url: null },
]

function formatDate(d: string) {
  return new Date(d).toLocaleDateString('de-CH', { day:'2-digit', month:'long', year:'numeric' })
}

export default async function NewsPage() {
  const { data } = await supabase.from('news_articles').select('*').order('published_at', { ascending: false })
  const articles = (data && data.length > 0) ? data : FALLBACK

  const news = articles.filter((a: any) => a.category !== 'geschaeftsbericht')
  const berichte = articles.filter((a: any) => a.category === 'geschaeftsbericht')

  return (
    <>
      <section className="py-20 md:py-28 bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-8 md:px-16">
          <p className="text-xs font-semibold tracking-[0.2em] uppercase text-gray-400 mb-4">TERRA HELVETICA</p>
          <h1 className="text-4xl md:text-5xl font-bold mb-6">News</h1>
        </div>
      </section>

      {/* News */}
      <section id="news" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-8 md:px-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-10">Aktuelles</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {news.map((article: any) => (
              <Link key={article.id} href={`/news/${article.slug}`} className="group">
                <div className="bg-gray-50 rounded-2xl overflow-hidden border border-gray-100 hover:shadow-md transition-shadow h-full flex flex-col">
                  {article.image_url ? (
                    <div className="relative h-48">
                      <Image src={article.image_url} alt={article.title} fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
                    </div>
                  ) : (
                    <div className="h-48 flex items-center justify-center" style={{ background: 'rgba(44,120,115,0.06)' }}>
                      <span className="text-4xl">📰</span>
                    </div>
                  )}
                  <div className="p-6 flex-1 flex flex-col">
                    <p className="text-xs text-gray-400 mb-3">{formatDate(article.published_at)}</p>
                    <h3 className="font-semibold text-gray-900 mb-3 group-hover:text-[#2C7873] transition-colors">{article.title}</h3>
                    <p className="text-sm text-gray-600 leading-relaxed flex-1">{article.excerpt}</p>
                    <span className="mt-4 text-sm font-medium" style={{ color: '#2C7873' }}>Weiterlesen →</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Geschäftsberichte */}
      {berichte.length > 0 && (
        <section id="geschaeftsberichte" className="py-20 bg-gray-50">
          <div className="max-w-7xl mx-auto px-8 md:px-16">
            <h2 className="text-2xl font-bold text-gray-900 mb-10">Geschäftsberichte</h2>
            <div className="space-y-3">
              {berichte.map((article: any) => (
                <Link
                  key={article.id}
                  href={`/news/${article.slug}`}
                  className="flex items-center gap-4 bg-white rounded-xl px-6 py-4 border border-gray-100 hover:border-[#2C7873] hover:shadow-sm transition-all"
                >
                  <span className="text-2xl">📄</span>
                  <div className="flex-1">
                    <p className="font-medium text-gray-900">{article.title}</p>
                    <p className="text-sm text-gray-400">{formatDate(article.published_at)}</p>
                  </div>
                  <span className="text-sm font-medium" style={{ color: '#2C7873' }}>Ansehen →</span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Newsletter */}
      <section className="py-20 md:py-28" style={{ backgroundColor: '#238472' }}>
        <div className="max-w-7xl mx-auto px-8 md:px-16">
          <NewsletterForm />
        </div>
      </section>
    </>
  )
}
