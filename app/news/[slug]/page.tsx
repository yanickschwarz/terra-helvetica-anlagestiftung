import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { supabase } from '@/lib/supabase'

export default async function NewsDetailPage({ params }: { params: { slug: string } }) {
  const { data: article } = await supabase
    .from('news_articles')
    .select('*')
    .eq('slug', params.slug)
    .single()

  if (!article) notFound()

  return (
    <>
      <div className="pt-32 pb-8 px-8 md:px-16 max-w-4xl mx-auto">
        <Link href="/news" className="text-sm text-gray-400 hover:text-gray-600 mb-6 inline-block">← Zurück zu News</Link>
        {article.category && (
          <span className="text-xs font-medium px-2 py-1 rounded-full bg-gray-100 text-gray-500 mb-4 inline-block">{article.category}</span>
        )}
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mt-4 mb-4">{article.title}</h1>
        <p className="text-gray-400 text-sm">{new Date(article.published_at).toLocaleDateString('de-CH', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
      </div>
      {article.image_url && (
        <div className="max-w-4xl mx-auto px-8 md:px-16 mb-10">
          <div className="relative h-80 rounded-2xl overflow-hidden">
            <Image src={article.image_url} alt={article.title} fill className="object-cover" />
          </div>
        </div>
      )}
      <div className="max-w-4xl mx-auto px-8 md:px-16 pb-24">
        {article.excerpt && <p className="text-xl text-gray-600 leading-relaxed mb-8 font-light border-l-4 pl-6" style={{borderColor:'#2C7873'}}>{article.excerpt}</p>}
        {article.content && (
          <div className="prose prose-lg max-w-none text-gray-700 leading-relaxed whitespace-pre-wrap">
            {article.content}
          </div>
        )}
      </div>
    </>
  )
}
