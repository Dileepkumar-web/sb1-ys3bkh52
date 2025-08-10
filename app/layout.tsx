import './globals.css'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Dileep Front Desk System',
  description: 'Professional front desk management system for operations',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  )
}