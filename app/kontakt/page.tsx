'use client'
import { useState } from 'react'
import type { Metadata } from 'next'

export default function KontaktPage() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', subject: '', message: '' })
  const [status, setStatus] = useState<'idle'|'sending'|'sent'|'error'>('idle')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus('sending')
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      if (res.ok) {
        setStatus('sent')
        setForm({ name: '', email: '', phone: '', subject: '', message: '' })
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('error')
    }
  }

  return (
    <>
      <section className="py-20 md:py-28 bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-8 md:px-16">
          <p className="text-xs font-semibold tracking-[0.2em] uppercase text-gray-400 mb-4">TERRA HELVETICA</p>
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Kontakt</h1>
          <p className="text-lg text-gray-500 font-light max-w-xl">
            Wir freuen uns auf Ihre Nachricht.
          </p>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-8 md:px-16">
          <div className="grid md:grid-cols-2 gap-16">
            {/* Contact info */}
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-10">Kontaktdaten</h2>
              <div className="space-y-8">
                {[
                  { label: 'Adresse', lines: ['Terra Helvetica Anlagestiftung', 'Bahnhofstrasse 92', '8500 Frauenfeld'] },
                  { label: 'Telefon', lines: ['+41 52 511 44 00'] },
                  { label: 'E-Mail', lines: ['info@terrahelvetica-anlagestiftung.ch'] },
                ].map(item => (
                  <div key={item.label}>
                    <p className="text-xs font-semibold tracking-widest uppercase text-gray-400 mb-2">{item.label}</p>
                    {item.lines.map(line => (
                      <p key={line} className="text-gray-700">{line}</p>
                    ))}
                  </div>
                ))}
              </div>
            </div>

            {/* Form */}
            <div className="bg-white rounded-2xl p-8 md:p-10 shadow-sm border border-gray-100">
              <h2 className="text-2xl font-bold text-gray-900 mb-8">Nachricht senden</h2>
              {status === 'sent' ? (
                <div className="text-center py-12">
                  <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4" style={{ background: 'rgba(44,120,115,0.1)' }}>
                    <svg className="w-8 h-8" style={{ color: '#2C7873' }} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">Nachricht gesendet!</h3>
                  <p className="text-gray-500">Wir melden uns so bald wie möglich bei Ihnen.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Name *</label>
                      <input
                        required
                        value={form.name}
                        onChange={e => setForm(f => ({...f, name: e.target.value}))}
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-[#2C7873] transition-colors"
                        placeholder="Ihr Name"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Telefon</label>
                      <input
                        value={form.phone}
                        onChange={e => setForm(f => ({...f, phone: e.target.value}))}
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-[#2C7873] transition-colors"
                        placeholder="+41 ..."
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">E-Mail *</label>
                    <input
                      required type="email"
                      value={form.email}
                      onChange={e => setForm(f => ({...f, email: e.target.value}))}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-[#2C7873] transition-colors"
                      placeholder="ihre@email.ch"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Betreff</label>
                    <input
                      value={form.subject}
                      onChange={e => setForm(f => ({...f, subject: e.target.value}))}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-[#2C7873] transition-colors"
                      placeholder="Betreff"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Nachricht *</label>
                    <textarea
                      required rows={5}
                      value={form.message}
                      onChange={e => setForm(f => ({...f, message: e.target.value}))}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-[#2C7873] transition-colors resize-none"
                      placeholder="Ihre Nachricht..."
                    />
                  </div>
                  {status === 'error' && (
                    <p className="text-red-500 text-sm">Fehler beim Senden. Bitte versuchen Sie es erneut.</p>
                  )}
                  <button
                    type="submit"
                    disabled={status === 'sending'}
                    className="w-full py-3.5 rounded-xl text-white text-sm font-medium transition-opacity disabled:opacity-60"
                    style={{ background: '#2C7873' }}
                  >
                    {status === 'sending' ? 'Wird gesendet...' : 'Nachricht senden'}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
