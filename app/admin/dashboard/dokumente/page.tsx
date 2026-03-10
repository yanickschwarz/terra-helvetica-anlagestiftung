'use client'
import { useEffect, useState, useRef } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { supabase } from '@/lib/supabase'

const CATEGORIES = ['Reglemente & Statuten', 'Prospekte & Broschüren', 'Investoren-Reportings', 'Geschäftsberichte', 'ESG-Reporting', 'Newsletter']

export default function AdminDokumentePage() {
  const router = useRouter()
  const [docs, setDocs] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [uploading, setUploading] = useState(false)
  const [form, setForm] = useState({ title: '', category: CATEGORIES[0], language: 'DE', year: new Date().getFullYear() })
  const fileRef = useRef<HTMLInputElement>(null)
  const [msg, setMsg] = useState('')

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => {
      if (!data.user) { router.push('/admin/login'); return }
    })
    loadDocs()
  }, [router])

  const loadDocs = async () => {
    const { data } = await supabase.from('documents').select('*').order('category').order('sort_order')
    setDocs(data || [])
    setLoading(false)
  }

  const handleUpload = async (e: React.FormEvent) => {
    e.preventDefault()
    const file = fileRef.current?.files?.[0]
    if (!file) { setMsg('Bitte eine Datei auswählen.'); return }
    setUploading(true)
    setMsg('')
    try {
      const fileName = `${Date.now()}-${file.name.replace(/\s/g, '_')}`
      const { data: uploadData, error: uploadError } = await supabase.storage
        .from('documents')
        .upload(fileName, file, { contentType: file.type })
      if (uploadError) throw uploadError
      const { data: urlData } = supabase.storage.from('documents').getPublicUrl(fileName)
      const { error: dbError } = await supabase.from('documents').insert({
        title: form.title,
        category: form.category,
        language: form.language,
        year: form.year,
        file_url: urlData.publicUrl,
        sort_order: docs.length,
      })
      if (dbError) throw dbError
      setMsg('Dokument erfolgreich hochgeladen!')
      setForm({ title: '', category: CATEGORIES[0], language: 'DE', year: new Date().getFullYear() })
      if (fileRef.current) fileRef.current.value = ''
      loadDocs()
    } catch (err: any) {
      setMsg(`Fehler: ${err.message}`)
    }
    setUploading(false)
  }

  const deleteDoc = async (id: string, fileUrl: string) => {
    if (!confirm('Dokument wirklich löschen?')) return
    const fileName = fileUrl.split('/').pop()
    if (fileName) await supabase.storage.from('documents').remove([fileName])
    await supabase.from('documents').delete().eq('id', id)
    loadDocs()
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b px-8 py-4 flex items-center gap-4">
        <Link href="/admin/dashboard" className="text-gray-400 hover:text-gray-600">← Dashboard</Link>
        <h1 className="text-lg font-semibold text-gray-900">Dokumente verwalten</h1>
      </header>

      <div className="max-w-4xl mx-auto px-8 py-10 space-y-8">
        {/* Upload Form */}
        <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
          <h2 className="font-semibold text-gray-900 mb-6">Neues Dokument hochladen</h2>
          <form onSubmit={handleUpload} className="space-y-4">
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Titel *</label>
                <input required value={form.title} onChange={e => setForm({...form, title: e.target.value})}
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2" placeholder="z.B. Factsheet 2024" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Kategorie</label>
                <select value={form.category} onChange={e => setForm({...form, category: e.target.value})}
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm bg-white focus:outline-none focus:ring-2">
                  {CATEGORIES.map(c => <option key={c}>{c}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Sprache</label>
                <select value={form.language} onChange={e => setForm({...form, language: e.target.value})}
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm bg-white focus:outline-none focus:ring-2">
                  <option>DE</option><option>FR</option><option>EN</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Jahr</label>
                <input type="number" value={form.year} onChange={e => setForm({...form, year: +e.target.value})}
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2" />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">PDF-Datei *</label>
              <input ref={fileRef} type="file" accept=".pdf" required
                className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm" />
            </div>
            {msg && <p className={`text-sm ${msg.includes('Fehler') ? 'text-red-500' : 'text-green-600'}`}>{msg}</p>}
            <button type="submit" disabled={uploading}
              className="px-8 py-3 rounded-xl text-white text-sm font-medium disabled:opacity-60"
              style={{background:'#2C7873'}}>
              {uploading ? 'Hochladen...' : 'Hochladen'}
            </button>
          </form>
        </div>

        {/* Documents List */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="px-8 py-5 border-b border-gray-100">
            <h2 className="font-semibold text-gray-900">Alle Dokumente ({docs.length})</h2>
          </div>
          {loading ? (
            <div className="p-8 text-center text-gray-400">Laden...</div>
          ) : docs.length === 0 ? (
            <div className="p-8 text-center text-gray-400">Noch keine Dokumente hochgeladen.</div>
          ) : (
            <div className="divide-y divide-gray-50">
              {docs.map((doc) => (
                <div key={doc.id} className="px-8 py-4 flex items-center justify-between hover:bg-gray-50">
                  <div>
                    <p className="text-sm font-medium text-gray-900">{doc.title}</p>
                    <p className="text-xs text-gray-400 mt-0.5">{doc.category} · {doc.language} · {doc.year}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <a href={doc.file_url} target="_blank" rel="noopener noreferrer" className="text-xs px-3 py-1.5 rounded-full bg-gray-100 text-gray-600 hover:bg-gray-200">
                      Ansehen
                    </a>
                    <button onClick={() => deleteDoc(doc.id, doc.file_url)} className="text-xs px-3 py-1.5 rounded-full bg-red-50 text-red-500 hover:bg-red-100">
                      Löschen
                    </button>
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
