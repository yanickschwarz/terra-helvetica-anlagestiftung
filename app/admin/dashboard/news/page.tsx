'use client'
import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { supabase } from '@/lib/supabase'

export default function AdminNewsPage() {
  const router = useRouter()
  const [articles, setArticles] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [msg, setMsg] = useState('')
  const [editing, setEditing] = useState<string|null>(null)
  const [form, setForm] = useState({ title: '', slug: '', excerpt: '', content: '', category: 'News', image_url: '', published_at: new Date().toISOString().split('T')[0] })

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => { if (!data.user) router.push('/admin/login') })
    loadArticles()
  }, [router])

  const loadArticles = async () => {
    const { data } = await supabase.from('news_articles').select('*').order('published_at', { ascending: false })
    setArticles(data || [])
    setLoading(false)
  }

  const generateSlug = (title: string) => title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSaving(true)
    setMsg('')
    try {
      const slug = form.slug || generateSlug(form.title)
      if (editing) {
        await supabase.from('news_articles').update({...form, slug}).eq('id', editing)
        setMsg('Artikel aktualisiert!')
        setEditing(null)
      } else {
        await supabase.from('news_articles').insert({...form, slug})
        setMsg('Artikel veröffentlicht!')
      }
      setForm({ title:'',slug:'',excerpt:'',content:'',category:'News',image_url:'', published_at: new Date().toISOString().split('T')[0] })
      loadArticles()
    } catch (err: any) { setMsg(`Fehler: ${err.message}`) }
    setSaving(false)
  }

  const deleteArticle = async (id: string) => {
    if (!confirm('Artikel wirklich löschen?')) return
    await supabase.from('news_articles').delete().eq('id', id)
    loadArticles()
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b px-8 py-4 flex items-center gap-4">
        <Link href="/admin/dashboard" className="text-gray-400 hover:text-gray-600">← Dashboard</Link>
        <h1 className="text-lg font-semibold text-gray-900">News verwalten</h1>
      </header>
      <div className="max-w-4xl mx-auto px-8 py-10 space-y-8">
        <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
          <h2 className="font-semibold text-gray-900 mb-6">{editing ? 'Artikel bearbeiten' : 'Neuer Artikel'}</h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid md:grid-cols-2 gap-4">
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-1">Titel *</label>
                <input required value={form.title} onChange={e => setForm({...form, title: e.target.value, slug: generateSlug(e.target.value)})}
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Kategorie</label>
                <select value={form.category} onChange={e => setForm({...form, category: e.target.value})}
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm bg-white focus:outline-none">
                  <option>News</option><option>Geschäftsberichte</option><option>Reporting</option><option>Personalien</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Datum</label>
                <input type="date" value={form.published_at} onChange={e => setForm({...form, published_at: e.target.value})}
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none" />
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-1">Bild URL</label>
                <input value={form.image_url} onChange={e => setForm({...form, image_url: e.target.value})}
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none" placeholder="https://..." />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Kurzbeschreibung (Teaser)</label>
              <textarea rows={2} value={form.excerpt} onChange={e => setForm({...form, excerpt: e.target.value})}
                className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm resize-none focus:outline-none" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Inhalt</label>
              <textarea rows={8} value={form.content} onChange={e => setForm({...form, content: e.target.value})}
                className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm resize-none focus:outline-none font-mono text-xs" placeholder="Artikel-Inhalt..." />
            </div>
            {msg && <p className={`text-sm ${msg.includes('Fehler')?'text-red-500':'text-green-600'}`}>{msg}</p>}
            <div className="flex gap-3">
              <button type="submit" disabled={saving} className="px-8 py-3 rounded-xl text-white text-sm font-medium disabled:opacity-60" style={{background:'#2C7873'}}>
                {saving ? 'Speichern...' : editing ? 'Aktualisieren' : 'Veröffentlichen'}
              </button>
              {editing && <button type="button" onClick={() => { setEditing(null); setForm({title:'',slug:'',excerpt:'',content:'',category:'News',image_url:'',published_at:new Date().toISOString().split('T')[0]}) }}
                className="px-8 py-3 rounded-xl bg-gray-100 text-gray-600 text-sm">Abbrechen</button>}
            </div>
          </form>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="px-8 py-5 border-b border-gray-100">
            <h2 className="font-semibold text-gray-900">Alle Artikel ({articles.length})</h2>
          </div>
          {loading ? <div className="p-8 text-center text-gray-400">Laden...</div> : (
            <div className="divide-y divide-gray-50">
              {articles.map((a) => (
                <div key={a.id} className="px-8 py-4 flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-900">{a.title}</p>
                    <p className="text-xs text-gray-400 mt-0.5">{a.category} · {new Date(a.published_at).toLocaleDateString('de-CH')}</p>
                  </div>
                  <div className="flex gap-2">
                    <button onClick={() => { setEditing(a.id); setForm({title:a.title,slug:a.slug,excerpt:a.excerpt||'',content:a.content||'',category:a.category,image_url:a.image_url||'',published_at:a.published_at.split('T')[0]}); window.scrollTo(0,0) }}
                      className="text-xs px-3 py-1.5 rounded-full bg-gray-100 text-gray-600 hover:bg-gray-200">Bearbeiten</button>
                    <button onClick={() => deleteArticle(a.id)} className="text-xs px-3 py-1.5 rounded-full bg-red-50 text-red-500 hover:bg-red-100">Löschen</button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
