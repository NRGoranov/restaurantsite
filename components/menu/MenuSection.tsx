'use client'

import { motion } from 'framer-motion'
import MenuItem from './MenuItem'
import { MenuCategory } from '@/types/menu'

interface MenuSectionProps {
  category: MenuCategory
  index: number
}

export default function MenuSection({ category, index }: MenuSectionProps) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, duration: 0.6 }}
      viewport={{ once: true }}
      className="mb-16"
      id={category.id}
    >
      <div className="flex items-center mb-8">
        <div className="flex-1 h-px bg-primary-300"></div>
        <h2 className="heading-md px-6 text-center">{category.name}</h2>
        <div className="flex-1 h-px bg-primary-300"></div>
      </div>
      
      <p className="text-center text-gray-600 mb-10 max-w-2xl mx-auto">
        {category.description}
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {category.items.map((item, itemIndex) => (
          <MenuItem key={item.id} item={item} index={itemIndex} />
        ))}
      </div>
    </motion.section>
  )
}
