'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import { MenuItem as MenuItemType } from '@/types/menu'

interface MenuItemProps {
  item: MenuItemType
  index: number
}

export default function MenuItem({ item, index }: MenuItemProps) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      viewport={{ once: true }}
      className="card flex flex-col sm:flex-row overflow-hidden group"
    >
      <div className="relative w-full sm:w-48 h-48 sm:h-auto flex-shrink-0">
        <Image
          src={item.image}
          alt={item.name}
          fill
          className="object-cover group-hover:scale-110 transition-transform duration-500"
          sizes="(max-width: 640px) 100vw, 192px"
        />
      </div>
      <div className="p-6 flex-1 flex flex-col justify-between">
        <div>
          <div className="flex justify-between items-start mb-2">
            <h3 className="text-xl font-bold font-serif">{item.name}</h3>
            <span className="text-xl font-bold text-primary-600 ml-4">
              {item.price}
            </span>
          </div>
          <p className="text-gray-600 mb-3">{item.description}</p>
          {item.dietary && item.dietary.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {item.dietary.map((tag) => (
                <span
                  key={tag}
                  className="text-xs px-2 py-1 bg-green-100 text-green-700 rounded-full"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>
    </motion.div>
  )
}
