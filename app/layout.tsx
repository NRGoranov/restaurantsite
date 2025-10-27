import type { Metadata } from 'next'
import './globals.css'
import Sidebar from '@/components/layout/Sidebar'

export const metadata: Metadata = {
  title: 'La Belle Cuisine - Fine Dining Restaurant',
  description: 'Experience exquisite dining with our carefully crafted menu, elegant ambiance, and exceptional service.',
  keywords: 'restaurant, fine dining, menu, reservations, cuisine',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="font-sans">
        <div className="flex min-h-screen">
          <Sidebar />
          <main className="flex-1 lg:ml-64 transition-all duration-300">
            {children}
          </main>
        </div>
      </body>
    </html>
  )
}
