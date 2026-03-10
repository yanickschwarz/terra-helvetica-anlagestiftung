import Image from 'next/image'
import Link from 'next/link'
import { Metadata } from 'next'
import { supabase } from '@/lib/supabase'

export const metadata: Metadata = { title: 'News | Terra Helvetica Anlagestiftung' }

const defaultNews = [
  { id: '1', title: 'Erstes Halbjahr 2025: Terra Helvetica wächst', excerpt: 'Das erste Halbjahr 2025 verlief für die Terra Helvetica Anlagestiftung erfreulich. Das Portfolio wächst weiter.', published_at: '2025-07-01', category: 'News', image_url: '/images/building.jpg', slug: 'halbjahr-2025' },
  { id: '2', title: 'Geschäftsbericht 2024', excerpt: 'Der Geschäftsbericht 2024 der Terra Helvetica Anlagestiftung ist ab sofort verfügbar.', published_at: '2025-04-15', category: 'Geschäftsberichte', image_url: '/images/building.jpg', slug: 'geschaeftsbericht-2024' },
  { id: '3', title: 'Rollenwechsel in der Geschäftsleitung', excerpt: 'Die Terra Helvetica Anlagestiftung gibt einen Wechsel in der Geschäftsleitung bekannt.', published_at: '2025-02-01', category: 'News', image_url: '/images/building.jpg', slug: 'rollenwechsel-geschaeftsleitung' },
]

const reportings = [
  { label: 'Investoren-Reporting Dezember 2025', lang: 'DE', year: 2025 },
  { label: 'Investoren-Reporting September 2025', lang: 'DE', year: 2025 },
  { label: 'Investoren-Reporting Juni 2025', lang: 'DE', year: 2025 },
  { label: 'Investoren-Reporting März 2025', lang: 'DE', year: 2025 },
  { label: 'Investoren-Reporting Dezember 2024', lang: 'DE', year: 2024 },
  { label: 'Investoren-Reporting Dècembre 2025', lang: 'FR', year: 2025 },
  { label: 'Investoren-Reporting Septembre 2025', lang: 'FR', year: 2025 },
]

const geschaeftsberichte = [
  { label: 'Geschäftsbericht 2024', lang: 'DE', year: 2024 },
  { label: 'Geschäftsbericht 2023', lang: 'DE', year: 2023 },
  { label: 'Geschäftsbericht 2022', lang: 'DE', year: 2022 },
  { label: 'Raport d\'activité 2024', lang: 'FR', year: 2024 },
  { label: 'Raport d\'activité 2023', lang: 'FR', year: 2023 },
  { label: 'Raport d\'activité 2022', lang: 'FR', year: 2022 },
]

async function getNews() {
  const { data } = await supabase.from('news_articles').select('*').order('published_at', { ascending: false })
  return data && data.length > 0 ? data : defaultNews
}

export default async function NewsPage() {
  const news = await getNews()

  return (
    <>
      <div className="pt-32 pb-16 px-8 md:px-16 max-w-7xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">News</h1>
        <p className="text-xl text-gray-500 max-w-2xl">Immobilien, Finanzen, Personalien – alles rund um die Terra Helvetica Anlagestiftung: Wir halten Sie auf dem Laufenden.</p>
      </div>

      {/* News Articles */}
      <section className="pb-16 px-8 md:px-16 max-w-7xl mx-auto">
        <div className="grid md:grid-cols-3 gap-8">
          {(news as any[]).filter(n => n.category === 'News' || !n.category?.includes('bericht')).slice(0,6).map((article: any) => (
            <Link key={article.id} href={`/news/${article.slug}`} className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow border border-gray-100 group">
              <div className="relative h-48 overflow-hidden">
                <Image src={article.image_url || '/images/building.jpg'} alt={article.title} fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
              </div>
              <div className="p-6">
                {article.category && (
                  <span className="text-xs font-medium px-2 py-1 rounded-full bg-gray-100 text-gray-500 mb-3 inline-block">{article.category}</span>
                )}
                <h3 className="font-semibold text-gray-900 mb-2 group-hover:text-brand-teal transition-colors">{article.title}</h3>
                {article.excerpt && <p className="text-sm text-gray-500 line-clamp-2">{article.excerpt}</p>}
                <p className="text-xs text-gray-400 mt-4">{new Date(article.published_at).toLocaleDateString('de-CH')}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Geschäftsberichte */}
      <section id="geschaeftsberichte" className="py-16 px-8 md:px-16 max-w-7xl mx-auto">
        <h2 className="text-2xl font-semibold text-gray-900 mb-8">Geschäftsberichte</h2>
        <div className="grid md:grid-cols-2 gap-3">
          {geschaeftsberichte.map((item) => (
            <a key={item.label} href="#" className="flex items-center justify-between p-4 rounded-xl bg-gray-50 hover:bg-gray-100 transition-colors group">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{background:'#2C7873'}}>
                  <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                </div>
                <span className="text-sm font-medium text-gray-900">{item.label}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xs px-2 py-0.5 rounded-full bg-gray-200 text-gray-500">{item.lang}</span>
                <svg className="w-4 h-4 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                </svg>
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* Reportings */}
      <section id="reportings" className="py-16 px-8 md:px-16 max-w-7xl mx-auto border-t border-gray-100">
        <h2 className="text-2xl font-semibold text-gray-900 mb-8">Investoren-Reportings</h2>
        <div className="grid md:grid-cols-2 gap-3">
          {reportings.map((item) => (
            <a key={item.label} href="#" className="flex items-center justify-between p-4 rounded-xl bg-gray-50 hover:bg-gray-100 transition-colors group">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{background:'#2C7873'}}>
                  <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                </div>
                <span className="text-sm font-medium text-gray-900">{item.label}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xs px-2 py-0.5 rounded-full bg-gray-200 text-gray-500">{item.lang}</span>
                <svg className="w-4 h-4 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                </svg>
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* Newsletter */}
      <section id="newsletter" className="py-20 mx-8 md:mx-16 mb-16 rounded-3xl" style={{background:'#2C7873'}}>
        <div className="max-w-2xl mx-auto text-center px-8">
          <h2 className="text-2xl font-bold text-white mb-4">Newsletter abonnieren</h2>
          <p className="text-white/80 mb-8">Damit Sie die News, Finanzberichte und Investor Reportings automatisch zugesendet bekommen, können Sie sich hier anmelden.</p>
          <a href="/kontakt" className="inline-block px-8 py-3 bg-white rounded-full text-sm font-medium hover:bg-gray-50 transition-colors" style={{color:'#2C7873'}}>
            Newsletter anmelden
          </a>
        </div>
      </section>
    </>
  )
}
