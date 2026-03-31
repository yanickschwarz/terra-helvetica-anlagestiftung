'use server'

import { createClient } from '@supabase/supabase-js'

export async function subscribeNewsletter(formData: FormData) {
  const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  )

  const anrede = formData.get('anrede') as string
  const vorname = formData.get('vorname') as string
  const nachname = formData.get('nachname') as string
  const email = formData.get('email') as string

  if (!anrede || !vorname || !nachname || !email) {
    return { success: false, error: 'Bitte alle Felder ausfüllen.' }
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  if (!emailRegex.test(email)) {
    return { success: false, error: 'Bitte eine gültige E-Mail-Adresse eingeben.' }
  }

  const { error } = await supabase
    .from('newsletter_subscribers')
    .insert({ anrede, vorname, nachname, email })

  if (error) {
    if (error.code === '23505') {
      return { success: false, error: 'Diese E-Mail-Adresse ist bereits angemeldet.' }
    }
    return { success: false, error: 'Ein Fehler ist aufgetreten. Bitte versuchen Sie es später erneut.' }
  }

  return { success: true }
}
