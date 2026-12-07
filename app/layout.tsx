import type { Metadata } from 'next'
import './globals.css'
import { SiteShell } from '@/components/juniper/Site'
export const metadata: Metadata = {
  title: {default:'Juniper Kitchen — A table worth gathering around',template:'%s | Juniper Kitchen'},
  description:'Discover Juniper Kitchen, contemporary seasonal dining, and a thoughtful table reservation experience. An NRG restaurant concept demonstration.',
  robots:{index:false,follow:false},
}
export default function RootLayout({children}:{children:React.ReactNode}) {
  return <html lang="en"><body><SiteShell>{children}</SiteShell></body></html>
}
