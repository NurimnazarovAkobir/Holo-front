import '../styles/globals.css'
import Header from '../components/Header'
import React from 'react'

export const metadata = {
  title: 'Holo TV',
  description: 'Animated streaming platform concept inspired by modern TV portals.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Header />
        <main>
          {children}
        </main>
      </body>
    </html>
  )
}
