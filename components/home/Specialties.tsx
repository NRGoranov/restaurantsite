'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'

const specialties = [
  {
    id: 1,
    name: 'Signature Steak',
    description: 'Prime beef aged to perfection, served with truffle butter',
    image: 'https://images.unsplash.com/photo-1558030006-450675393462?w=800&h=600&fit=crop',
    price: '$48',
  },
  {
    id: 2,
    name: 'Fresh Seafood',
    description: 'Daily catch prepared with Mediterranean flavors',
    image: 'https://images.unsplash.com/photo-1559847844-5315695dadae?w=800&h=600&fit=crop',
    price: '$42',
  },
  {
    id: 3,
    name: 'Artisan Pasta',
    description: 'Handmade pasta with seasonal ingredients',
    image: 'https://images.unsplash.com/photo-1645112411341-6c4fd023714a?w=800&h=600&fit=crop',
    price: '$32',
  },
]

export default function Specialties() {
  return (
    <section className="section-container">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="text-center mb-12"
      >
        <h2 className="heading-lg mb-4">Our Specialties</h2>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
          Discover our chef's signature creations, prepared with the finest ingredients
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
        {specialties.map((item, index) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.15, duration: 0.5 }}
            viewport={{ once: true }}
            className="card group"
          >
            <div className="relative h-64 overflow-hidden">
              <Image
                src={item.image}
                alt={item.name}
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-500"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              />
            </div>
            <div className="p-6">
              <div className="flex justify-between items-start mb-3">
                <h3 className="text-2xl font-bold font-serif">{item.name}</h3>
                <span className="text-xl font-bold text-primary-600">{item.price}</span>
              </div>
              <p className="text-gray-600">{item.description}</p>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="text-center">
        <Link href="/menu">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="btn-primary"
          >
            View Full Menu
          </motion.button>
        </Link>
      </div>
    </section>
  )
}
