import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Crisis Intervention AI Chatbot',
  description: '24/7 AI-powered crisis intervention and support system',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="font-sans antialiased">{children}</body>
    </html>
  )
} 