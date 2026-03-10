import { Metadata } from 'next'

export const metadata: Metadata = { title: 'Admin | Terra Helvetica' }

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div style={{ fontFamily: 'Inter, sans-serif' }}>
      {children}
    </div>
  )
}
