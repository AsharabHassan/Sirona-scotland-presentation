import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Sirona Aesthetics — AI Agents',
  description: 'The future of aesthetic clinic growth',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="bg-navy font-montserrat text-white h-screen w-screen overflow-hidden">
        {children}
      </body>
    </html>
  )
}
