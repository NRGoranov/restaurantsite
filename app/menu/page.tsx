'use client'

import MenuSection from '@/components/menu/MenuSection'
import MenuHeader from '@/components/menu/MenuHeader'
import { menuData } from '@/data/menuData'

export default function MenuPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <MenuHeader />
      <div className="section-container">
        {menuData.map((category, index) => (
          <MenuSection key={category.id} category={category} index={index} />
        ))}
      </div>
    </div>
  )
}
