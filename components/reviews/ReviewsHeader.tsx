'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import { Star } from 'lucide-react'

export default function ReviewsHeader() {
  return (
    <div className="relative h-80 flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <Image
          src="https://images.unsplash.com/photo-1555244162-803834f70033?w=1920&h=1080&fit=crop"
          alt="Happy diners enjoying their meal"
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
        <h1 className="heading-xl mb-4 text-white">Guest Reviews</h1>
        <div className="flex items-center justify-center gap-2 mb-4">
          {[...Array(5)].map((_, i) => (
            <Star key={i} className="w-8 h-8 fill-primary-500 text-primary-500" />
          ))}
        </div>
        <p className="text-xl text-gray-200 max-w-2xl mx-auto">
          See what our guests are saying about their dining experience
        </p>
      </motion.div>
    </div>
  )
}
