'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'

export default function ReservationHeader() {
  return (
    <div className="relative h-80 flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <Image
          src="https://images.unsplash.com/photo-1600891964092-4316c288032e?w=1920&h=1080&fit=crop"
          alt="Elegant restaurant table setting"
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
        <h1 className="heading-xl mb-4 text-white">Reserve Your Table</h1>
        <p className="text-xl text-gray-200 max-w-2xl mx-auto">
          Book your dining experience with us
        </p>
      </motion.div>
    </div>
  )
}
