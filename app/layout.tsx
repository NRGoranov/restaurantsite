import type { Metadata, Viewport } from 'next'
import './globals.css'
import { SiteShell } from '@/components/juniper/Site'
const description='Seasonal ingredients, thoughtful cooking and unhurried evenings. Explore the Juniper Kitchen concept, menu and custom reservation experience, designed by NRG.'
export const metadata: Metadata = {
  metadataBase:new URL('https://restaurantsite-ecru.vercel.app'),
  title:{default:'Juniper Kitchen — A table worth gathering around',template:'%s | Juniper Kitchen'},
  description,
  applicationName:'Juniper Kitchen',
  authors:[{name:'NRG',url:'https://nrgtrw.com'}],
  creator:'NRG',
  publisher:'NRG',
  openGraph:{type:'website',siteName:'Juniper Kitchen',title:'Juniper Kitchen — A table worth gathering around',description,locale:'en_US',alternateLocale:['bg_BG'],images:[{url:'/opengraph-image',width:1200,height:630,alt:'Juniper Kitchen — a fictional restaurant concept designed by NRG'}]},
  twitter:{card:'summary_large_image',title:'Juniper Kitchen — A table worth gathering around',description,images:['/opengraph-image']},
  icons:{icon:[{url:'/icon.svg',type:'image/svg+xml'}]},
  robots:{index:false,follow:false},
}
export const viewport:Viewport={themeColor:'#344537',colorScheme:'light'}
export default function RootLayout({children}:{children:React.ReactNode}) {
  return <html lang="en"><body><SiteShell>{children}</SiteShell></body></html>
}
