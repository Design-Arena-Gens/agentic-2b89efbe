import './globals.css'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Neptune Business Plan',
  description: 'Neptune Business Plan Data Sheet',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
