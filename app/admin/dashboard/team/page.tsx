'use client'
import { useEffect, useState, useRef } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import Image from 'next/image'
import { supabase } from '@/lib/supabase'

const TYPES = [
  { value: 'team', label: 'Team' },
  { value: 'stiftungsrat', label: 'Stiftungsrat' },
  { value: 'partner', label: 'Partner' },
]

export default function AdminTeamPage() {
  const router = useRouter()
  const [members, setMembers] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [msg, setMsg] = useState('')
  const [form, setForm] = useState({ name: '', role: '', type: 'team', email: '', phone: '', bio: '' })
  const [editing, setEditing] = useState<string|null>(null)
  const fileRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => {
      if (!data.user) router.push('/admin/login')
    })
    loadMembers()
  }, [router])

  const loadMembers = async () => {
    const { data } = await supabase.from('team_members').select('*').order('sort_order')
    setMembers(data || [])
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
        const fileName = `team/${Date.now()}-${file.name.replace(/\s/g, '_')}`
        const { error: uploadErr } = await supabase.storage.from('images').upload(fileName, file)
        if (uploadErr) throw uploadErr
        const { data } = supabase.storage.from('images').getPublicUrl(fileName)
        image_url = data.publicUrl
      }

      if (editing) {
        const updateData: any = { ...form }
        if (image_url) updateData.image_url = image_url
        await supabase.from('team_members').update(updateData).eq('id', editing)
        setMsg('Mitglied aktualisiert!')
        setEditing(null)
      } else {
        await supabase.from('team_members').insert({ ...form, image_url, sort_order: members.length })
        setMsg('Mitglied hinzugefügt!')
      }
      setForm({ name: '', role: '', type: 'team', email: '', phone: '', bio: '' })
      if (fileRef.current) fileRef.current.value = ''
      loadMembers()
    } catch (err: any) {
      setMsg(`Fehler: ${err.message}`)
    }
    setSaving(false)
  }

  const deleteMember = async (id: string) => {
    if (!confirm('Mitglied wirklich löschen?')) return
    await supabase.from('team_members').delete().eq('id', id)
    loadMembers()
  }

  const startEdit = (member: any) => {
    setForm({ name: member.name, role: member.role, type: member.type, email: member.email||'', phone: member.phone||'', bio: member.bio||'' })
    setEditing(member.id)
    window.scrollTo(0, 0)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b px-8 py-4 flex items-center gap-4">
        <Link href="/admin/dashboard" className="text-gray-400 hover:text-gray-600">← Dashboard</Link>
        <h1 className="text-lg font-semibold text-gray-900">Team & Stiftungsrat</h1>
      </header>

      <div className="max-w-4xl mx-auto px-8 py-10 space-y-8">
        <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
          <h2 className="font-semibold text-gray-900 mb-6">{editing ? 'Mitglied bearbeiten' : 'Neues Mitglied hinzufügen'}</h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Name *</label>
                <input required value={form.name} onChange={e => setForm({...form, name: e.target.value})}
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none" placeholder="Max Muster" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Funktion *</label>
                <input required value={form.role} onChange={e => setForm({...form, role: e.target.value})}
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none" placeholder="z.B. Portfoliomanager" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Typ</label>
                <select value={form.type} onChange={e => setForm({...form, type: e.target.value})}
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm bg-white focus:outline-none">
                  {TYPES.map(t => <option key={t.value} value={t.value}>{t.label}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">E-Mail</label>
                <input type="email" value={form.email} onChange={e => setForm({...form, email: e.target.value})}
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Telefon</label>
                <input value={form.phone} onChange={e => setForm({...form, phone: e.target.value})}
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Foto</label>
                <input ref={fileRef} type="file" accept="image/*"
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm" />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Bio / Beschreibung</label>
              <textarea rows={4} value={form.bio} onChange={e => setForm({...form, bio: e.target.value})}
                className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none resize-none" />
            </div>
            {msg && <p className={`text-sm ${msg.includes('Fehler') ? 'text-red-500' : 'text-green-600'}`}>{msg}</p>}
            <div className="flex gap-3">
              <button type="submit" disabled={saving}
                className="px-8 py-3 rounded-xl text-white text-sm font-medium disabled:opacity-60"
                style={{background:'#2C7873'}}>
                {saving ? 'Speichern...' : editing ? 'Aktualisieren' : 'Hinzufügen'}
              </button>
              {editing && <button type="button" onClick={() => { setEditing(null); setForm({ name:'',role:'',type:'team',email:'',phone:'',bio:'' }) }}
                className="px-8 py-3 rounded-xl bg-gray-100 text-gray-600 text-sm">Abbrechen</button>}
            </div>
          </form>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="px-8 py-5 border-b border-gray-100">
            <h2 className="font-semibold text-gray-900">Alle Mitglieder ({members.length})</h2>
          </div>
          {loading ? <div className="p-8 text-center text-gray-400">Laden...</div> : (
            <div className="divide-y divide-gray-50">
              {members.map((m) => (
                <div key={m.id} className="px-8 py-4 flex items-center gap-4">
                  {m.image_url && <img src={m.image_url} alt={m.name} className="w-12 h-12 rounded-full object-cover flex-shrink-0" />}
                  <div className="flex-1">
                    <p className="text-sm font-medium text-gray-900">{m.name}</p>
                    <p className="text-xs text-gray-400">{m.role} · {TYPES.find(t=>t.value===m.type)?.label}</p>
                  </div>
                  <div className="flex gap-2">
                    <button onClick={() => startEdit(m)} className="text-xs px-3 py-1.5 rounded-full bg-gray-100 text-gray-600 hover:bg-gray-200">Bearbeiten</button>
                    <button onClick={() => deleteMember(m.id)} className="text-xs px-3 py-1.5 rounded-full bg-red-50 text-red-500 hover:bg-red-100">Löschen</button>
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
