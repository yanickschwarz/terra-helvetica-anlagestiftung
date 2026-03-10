'use client'
import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { supabase } from '@/lib/supabase'

const SETTING_KEYS = [
  { key: 'hero_title', label: 'Hero-Titel', type: 'text' },
  { key: 'hero_subtitle', label: 'Hero-Untertitel', type: 'textarea' },
  { key: 'hero_badge', label: 'Hero-Badge Text', type: 'text' },
  { key: 'intro_text', label: 'Intro-Text (Startseite)', type: 'textarea' },
  { key: 'contact_email', label: 'Kontakt E-Mail', type: 'text' },
  { key: 'contact_phone', label: 'Telefon', type: 'text' },
  { key: 'contact_address', label: 'Adresse', type: 'textarea' },
  { key: 'ga_id', label: 'Google Analytics ID', type: 'text' },
  { key: 'footer_text', label: 'Footer-Text', type: 'textarea' },
]

export default function AdminSettingsPage() {
  const router = useRouter()
  const [settings, setSettings] = useState<Record<string,string>>({})
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [msg, setMsg] = useState('')

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => { if (!data.user) router.push('/admin/login') })
    loadSettings()
  }, [router])

  const loadSettings = async () => {
    const { data } = await supabase.from('site_settings').select('*')
    const map: Record<string,string> = {}
    data?.forEach((s: any) => { map[s.key] = s.value })
    setSettings(map)
    setLoading(false)
  }

  const handleSave = async (key: string, value: string) => {
    setSaving(true)
    await supabase.from('site_settings').upsert({ key, value }, { onConflict: 'key' })
    setMsg(`"${key}" gespeichert.`)
    setSaving(false)
    setTimeout(() => setMsg(''), 3000)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b px-8 py-4 flex items-center gap-4">
        <Link href="/admin/dashboard" className="text-gray-400 hover:text-gray-600">← Dashboard</Link>
        <h1 className="text-lg font-semibold text-gray-900">Einstellungen</h1>
      </header>
      <div className="max-w-3xl mx-auto px-8 py-10">
        {msg && <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-xl text-sm text-green-700">{msg}</div>}
        {loading ? <div className="text-center text-gray-400 py-16">Laden...</div> : (
          <div className="space-y-6">
            {SETTING_KEYS.map(({ key, label, type }) => (
              <div key={key} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                <label className="block text-sm font-semibold text-gray-900 mb-3">{label}</label>
                {type === 'textarea' ? (
                  <textarea rows={3} value={settings[key] || ''} onChange={e => setSettings({...settings, [key]: e.target.value})}
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm resize-none focus:outline-none mb-3" />
                ) : (
                  <input value={settings[key] || ''} onChange={e => setSettings({...settings, [key]: e.target.value})}
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none mb-3" />
                )}
                <button onClick={() => handleSave(key, settings[key] || '')} disabled={saving}
                  className="px-5 py-2 rounded-xl text-white text-xs font-medium disabled:opacity-60" style={{background:'#2C7873'}}>
                  Speichern
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
