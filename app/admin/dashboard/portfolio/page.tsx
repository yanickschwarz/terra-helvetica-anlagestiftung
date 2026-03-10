'use client'
import { useEffect, useState, useRef } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { supabase } from '@/lib/supabase'

export default function AdminPortfolioPage() {
  const router = useRouter()
  const [properties, setProperties] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [msg, setMsg] = useState('')
  const [editing, setEditing] = useState<string|null>(null)
  const [form, setForm] = useState({ name: '', location: '', canton: '', apartments: '', commercial_units: '', construction_year: '', status: 'active', description: '' })
  const fileRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => { if (!data.user) router.push('/admin/login') })
    loadProperties()
  }, [router])

  const loadProperties = async () => {
    const { data } = await supabase.from('portfolio_properties').select('*').order('sort_order')
    setProperties(data || [])
    setLoading(false)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSaving(true)
    setMsg('')
    try {
      let image_url = null
      const file = fileRef.current?.files?.[0]
      if (file) {
        const fileName = `portfolio/${Date.now()}-${file.name.replace(/\s/g,'-')}`
        await supabase.storage.from('images').upload(fileName, file)
        const { data } = supabase.storage.from('images').getPublicUrl(fileName)
        image_url = data.publicUrl
      }
      const data = {
        name: form.name, location: form.location, canton: form.canton,
        apartments: form.apartments ? +form.apartments : null,
        commercial_units: form.commercial_units ? +form.commercial_units : null,
        construction_year: form.construction_year || null,
        status: form.status, description: form.description,
        sort_order: properties.length,
      }
      if (editing) {
        await supabase.from('portfolio_properties').update(image_url ? {...data, image_url} : data).eq('id', editing)
        setMsg('Liegenschaft aktualisiert!')
        setEditing(null)
      } else {
        await supabase.from('portfolio_properties').insert({ ...data, image_url })
        setMsg('Liegenschaft hinzugefügt!')
      }
      setForm({ name:'',location:'',canton:'',apartments:'',commercial_units:'',construction_year:'',status:'active',description:'' })
      if (fileRef.current) fileRef.current.value = ''
      loadProperties()
    } catch (err: any) { setMsg(`Fehler: ${err.message}`) }
    setSaving(false)
  }

  const deleteProperty = async (id: string) => {
    if (!confirm('Liegenschaft wirklich löschen?')) return
    await supabase.from('portfolio_properties').delete().eq('id', id)
    loadProperties()
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b px-8 py-4 flex items-center gap-4">
        <Link href="/admin/dashboard" className="text-gray-400 hover:text-gray-600">← Dashboard</Link>
        <h1 className="text-lg font-semibold text-gray-900">Portfolio verwalten</h1>
      </header>
      <div className="max-w-4xl mx-auto px-8 py-10 space-y-8">
        <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
          <h2 className="font-semibold text-gray-900 mb-6">{editing ? 'Liegenschaft bearbeiten' : 'Neue Liegenschaft'}</h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid md:grid-cols-2 gap-4">
              {[['name','Ort / Name *','z.B. St. Gallen',true],['canton','Kanton *','z.B. SG',true],['apartments','Anzahl Wohnungen','',false],['commercial_units','Anzahl Gewerbe','',false],['construction_year','Baujahr','z.B. 2019',false]].map(([key,label,ph,req]) => (
                <div key={key as string}>
                  <label className="block text-sm font-medium text-gray-700 mb-1">{label as string}</label>
                  <input required={!!req} value={(form as any)[key as string]} onChange={e => setForm({...form, [key as string]: e.target.value})}
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none" placeholder={ph as string} />
                </div>
              ))}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Bild</label>
                <input ref={fileRef} type="file" accept="image/*" className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm" />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Beschreibung</label>
              <textarea rows={3} value={form.description} onChange={e => setForm({...form,description:e.target.value})}
                className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm resize-none focus:outline-none" />
            </div>
            {msg && <p className={`text-sm ${msg.includes('Fehler')?'text-red-500':'text-green-600'}`}>{msg}</p>}
            <div className="flex gap-3">
              <button type="submit" disabled={saving} className="px-8 py-3 rounded-xl text-white text-sm font-medium disabled:opacity-60" style={{background:'#2C7873'}}>
                {saving ? 'Speichern...' : editing ? 'Aktualisieren' : 'Hinzufügen'}
              </button>
              {editing && <button type="button" onClick={() => { setEditing(null); setForm({name:'',location:'',canton:'',apartments:'',commercial_units:'',construction_year:'',status:'active',description:''}) }}
                className="px-8 py-3 rounded-xl bg-gray-100 text-gray-600 text-sm">Abbrechen</button>}
            </div>
          </form>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="px-8 py-5 border-b border-gray-100">
            <h2 className="font-semibold text-gray-900">Alle Liegenschaften ({properties.length})</h2>
          </div>
          {loading ? <div className="p-8 text-center text-gray-400">Laden...</div> : (
            <div className="divide-y divide-gray-50">
              {properties.map((p) => (
                <div key={p.id} className="px-8 py-4 flex items-center gap-4">
                  {p.image_url && <img src={p.image_url} alt={p.name} className="w-16 h-12 rounded-lg object-cover flex-shrink-0" />}
                  <div className="flex-1">
                    <p className="text-sm font-medium text-gray-900">{p.name} <span className="text-gray-400 font-normal">({p.canton})</span></p>
                    <p className="text-xs text-gray-400">{p.apartments ? `${p.apartments} Wohnungen` : ''}{p.construction_year ? ` · ${p.construction_year}` : ''}</p>
                  </div>
                  <div className="flex gap-2">
                    <button onClick={() => { setEditing(p.id); setForm({name:p.name,location:p.location||'',canton:p.canton,apartments:p.apartments?.toString()||'',commercial_units:p.commercial_units?.toString()||'',construction_year:p.construction_year||'',status:p.status,description:p.description||''}); window.scrollTo(0,0) }}
                      className="text-xs px-3 py-1.5 rounded-full bg-gray-100 text-gray-600 hover:bg-gray-200">Bearbeiten</button>
                    <button onClick={() => deleteProperty(p.id)} className="text-xs px-3 py-1.5 rounded-full bg-red-50 text-red-500 hover:bg-red-100">Löschen</button>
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
