'use client'

import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { 
  Home, 
  UtensilsCrossed, 
  Calendar, 
  Image, 
  MessageSquare,
  Menu,
  X,
  ChefHat
} from 'lucide-react'

const navigation = [
  { name: 'Home', href: '/', icon: Home },
  { name: 'Menu', href: '/menu', icon: UtensilsCrossed },
  { name: 'Reservation', href: '/reservation', icon: Calendar },
  { name: 'Gallery', href: '/gallery', icon: Image },
  { name: 'Reviews', href: '/reviews', icon: MessageSquare },
]

export default function Sidebar() {
  const [isOpen, setIsOpen] = useState(false)
  const pathname = usePathname()

  return (
    <>
      {/* Mobile menu button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="lg:hidden fixed top-4 left-4 z-50 p-2 rounded-lg bg-primary-600 text-white shadow-lg hover:bg-primary-700 transition-colors"
        aria-label="Toggle menu"
      >
        {isOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Overlay for mobile */}
      {isOpen && (
        <div
          className="lg:hidden fixed inset-0 bg-black bg-opacity-50 z-30"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`
          fixed top-0 left-0 h-full w-64 bg-dark-900 text-white z-40
          transform transition-transform duration-300 ease-in-out
          ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        `}
      >
        <div className="flex flex-col h-full">
          {/* Logo */}
          <div className="p-6 border-b border-dark-700">
            <Link href="/" className="flex items-center space-x-2 group">
              <ChefHat className="w-8 h-8 text-primary-500 group-hover:text-primary-400 transition-colors" />
              <div>
                <h1 className="text-xl font-bold font-serif">La Belle Cuisine</h1>
                <p className="text-xs text-gray-400">Fine Dining</p>
              </div>
            </Link>
          </div>

          {/* Navigation */}
          <nav className="flex-1 p-4 space-y-2">
            {navigation.map((item) => {
              const isActive = pathname === item.href
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className={`
                    flex items-center space-x-3 px-4 py-3 rounded-lg
                    transition-all duration-200
                    ${
                      isActive
                        ? 'bg-primary-600 text-white shadow-lg'
                        : 'text-gray-300 hover:bg-dark-800 hover:text-white'
                    }
                  `}
                >
                  <item.icon className="w-5 h-5" />
                  <span className="font-medium">{item.name}</span>
                </Link>
              )
            })}
          </nav>

          {/* Contact Info */}
          <div className="p-6 border-t border-dark-700 space-y-2 text-sm text-gray-400">
            <p className="font-semibold text-white">Contact Us</p>
            <p>📞 (555) 123-4567</p>
            <p>📧 info@labellecuisine.com</p>
            <p>📍 123 Gourmet Street</p>
          </div>
        </div>
      </aside>
    </>
  )
}
