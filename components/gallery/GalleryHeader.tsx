'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'

export default function GalleryHeader() {
  return (
    <div className="relative h-80 flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <Image
          src="https://images.unsplash.com/photo-1572116469696-31de0f17cc34?w=1920&h=1080&fit=crop"
          alt="Restaurant bar and ambiance"
          fill
          className="object-cover brightness-50"
          sizes="100vw"
        />
      </div>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="relative z-10 text-center text-white px-4"
      >
        <h1 className="heading-xl mb-4 text-white">Our Gallery</h1>
        <p className="text-xl text-gray-200 max-w-2xl mx-auto">
          A visual journey through our culinary creations and elegant spaces
        </p>
      </motion.div>
    </div>
  )
}
