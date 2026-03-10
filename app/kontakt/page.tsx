'use client'
import { useState } from 'react'
import { Metadata } from 'next'

export default function KontaktPage() {
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', message: '', subject: '' })
  const [status, setStatus] = useState<'idle'|'sending'|'success'|'error'>('idle')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus('sending')
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      })
      if (res.ok) setStatus('success')
      else setStatus('error')
    } catch {
      setStatus('error')
    }
  }

  return (
    <>
      <div className="pt-32 pb-16 px-8 md:px-16 max-w-7xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Kontakt</h1>
        <p className="text-xl text-gray-500">Wir freuen uns auf Ihre Nachricht.</p>
      </div>

      <section className="pb-24 px-8 md:px-16 max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-20">
          {/* Contact Form */}
          <div>
            {status === 'success' ? (
              <div className="bg-green-50 border border-green-200 rounded-2xl p-10 text-center">
                <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4" style={{background:'#2C7873'}}>
                  <svg className="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">Nachricht gesendet!</h3>
                <p className="text-gray-600">Wir werden uns in Kürze bei Ihnen melden.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Name *</label>
                    <input type="text" required value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})}
                      className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 text-sm" 
                      style={{'--tw-ring-color':'#2C7873'} as any}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">E-Mail *</label>
                    <input type="email" required value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})}
                      className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 text-sm" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Telefon</label>
                  <input type="tel" value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})}
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 text-sm" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Betreff</label>
                  <select value={formData.subject} onChange={e => setFormData({...formData, subject: e.target.value})}
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 text-sm bg-white">
                    <option value="">Bitte wählen...</option>
                    <option>Zeichnung / Investition</option>
                    <option>Portfolio-Anfrage</option>
                    <option>Newsletter-Anmeldung</option>
                    <option>Medienanfrage</option>
                    <option>Sonstiges</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Nachricht *</label>
                  <textarea required rows={6} value={formData.message} onChange={e => setFormData({...formData, message: e.target.value})}
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 text-sm resize-none" />
                </div>
                <button type="submit" disabled={status === 'sending'}
                  className="w-full py-4 rounded-xl text-white font-medium transition-opacity disabled:opacity-60"
                  style={{background:'#2C7873'}}>
                  {status === 'sending' ? 'Wird gesendet...' : 'Nachricht senden'}
                </button>
                {status === 'error' && <p className="text-red-500 text-sm text-center">Fehler beim Senden. Bitte versuchen Sie es erneut.</p>}
              </form>
            )}
          </div>

          {/* Contact Info */}
          <div className="space-y-8">
            <div>
              <h3 className="font-semibold text-gray-900 text-lg mb-4">Kontaktdaten</h3>
              <div className="space-y-3 text-gray-600 text-sm">
                <p className="font-medium text-gray-900">Terra Helvetica Anlagestiftung</p>
                <p>Bahnhofstrasse 92<br />CH-8500 Frauenfeld</p>
                <p><a href="tel:+41433117000" className="hover:underline" style={{color:'#2C7873'}}>+41 43 311 70 00</a></p>
                <p><a href="mailto:info@terrahelvetica-anlagestiftung.ch" className="hover:underline text-xs break-all" style={{color:'#2C7873'}}>info@terrahelvetica-anlagestiftung.ch</a></p>
              </div>
            </div>
            <div className="bg-gray-50 rounded-2xl p-6">
              <h4 className="font-semibold text-gray-900 mb-3">Interessiert an einer Zeichnung?</h4>
              <p className="text-sm text-gray-600 leading-relaxed">
                Die Anlagegruppe «Wohnen Schweiz» ist offen für neue Zeichnungen. Kontaktieren Sie uns für weitere Informationen über Konditionen und Mindestanlage.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
