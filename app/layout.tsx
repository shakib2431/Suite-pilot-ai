import './globals.css'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'SuitePilot AI | Your NetSuite Expert',
  description: 'Production-ready AI Copilot for NetSuite users and developers.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <body className="bg-[#0a0a0a] text-white min-h-screen font-sans antialiased">
        {children}
      </body>
    </html>
  )
}