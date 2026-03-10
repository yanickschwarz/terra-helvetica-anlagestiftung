'use client'
import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import { supabase } from '@/lib/supabase'

const menuItems = [
  { href: '/admin/dashboard/dokumente', label: 'Dokumente', icon: '📄', desc: 'PDFs & Reglemente verwalten' },
  { href: '/admin/dashboard/news', label: 'News', icon: '📰', desc: 'News-Artikel verwalten' },
  { href: '/admin/dashboard/portfolio', label: 'Portfolio', icon: '🏠', desc: 'Liegenschaften verwalten' },
  { href: '/admin/dashboard/team', label: 'Team & Stiftungsrat', icon: '👥', desc: 'Mitglieder verwalten' },
  { href: '/admin/dashboard/settings', label: 'Einstellungen', icon: '⚙️', desc: 'Seitentexte & Konfiguration' },
]

export default function AdminDashboard() {
  const router = useRouter()
  const [user, setUser] = useState<any>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => {
      if (!data.user) { router.push('/admin/login'); return }
      setUser(data.user)
      setLoading(false)
    })
  }, [router])

  const handleLogout = async () => {
    await supabase.auth.signOut()
    router.push('/admin/login')
  }

  if (loading) return <div className="min-h-screen flex items-center justify-center"><div className="w-8 h-8 border-2 border-t-transparent rounded-full animate-spin" style={{borderColor:'#2C7873', borderTopColor:'transparent'}}></div></div>

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Admin Header */}
      <header className="bg-white border-b border-gray-100 px-8 py-4 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Image src="/images/logo.png" alt="Terra Helvetica" width={140} height={42} className="h-8 w-auto" />
          <span className="text-sm text-gray-400 border-l border-gray-200 pl-4">Admin</span>
        </div>
        <div className="flex items-center gap-4">
          <span className="text-sm text-gray-500">{user?.email}</span>
          <Link href="/" target="_blank" className="text-xs px-3 py-1.5 rounded-full bg-gray-100 text-gray-600 hover:bg-gray-200 transition-colors">
            Website ansehen ↗
          </Link>
          <button onClick={handleLogout} className="text-xs px-3 py-1.5 rounded-full border text-gray-600 hover:bg-gray-50 transition-colors">
            Abmelden
          </button>
        </div>
      </header>

      <div className="max-w-5xl mx-auto px-8 py-12">
        <h1 className="text-2xl font-semibold text-gray-900 mb-2">Dashboard</h1>
        <p className="text-gray-500 mb-10">Verwalten Sie alle Inhalte Ihrer Website.</p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {menuItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 hover:shadow-md hover:border-teal-200 transition-all group"
            >
              <div className="text-3xl mb-4">{item.icon}</div>
              <h3 className="font-semibold text-gray-900 mb-1 group-hover:text-teal-700 transition-colors">{item.label}</h3>
              <p className="text-sm text-gray-500">{item.desc}</p>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}
