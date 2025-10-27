'use client'

import { motion } from 'framer-motion'
import { Star } from 'lucide-react'
import Image from 'next/image'
import { reviewsData } from '@/data/reviewsData'

export default function ReviewsList() {
  return (
    <div className="mb-16">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="text-center mb-12"
      >
        <h2 className="heading-lg mb-4">What Our Guests Say</h2>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
          Real experiences from our valued customers
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {reviewsData.map((review, index) => (
          <motion.div
            key={review.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1, duration: 0.5 }}
            viewport={{ once: true }}
            className="card p-6"
          >
            {/* Rating */}
            <div className="flex gap-1 mb-4">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`w-5 h-5 ${
                    i < review.rating
                      ? 'fill-primary-500 text-primary-500'
                      : 'text-gray-300'
                  }`}
                />
              ))}
            </div>

            {/* Review Text */}
            <p className="text-gray-700 mb-6 italic leading-relaxed">
              "{review.text}"
            </p>

            {/* Author Info */}
            <div className="flex items-center gap-4 pt-4 border-t border-gray-200">
              <div className="relative w-12 h-12 rounded-full overflow-hidden bg-gray-200">
                {review.avatar ? (
                  <Image
                    src={review.avatar}
                    alt={review.author}
                    fill
                    className="object-cover"
                    sizes="48px"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-primary-100 text-primary-600 font-bold text-lg">
                    {review.author.charAt(0)}
                  </div>
                )}
              </div>
              <div>
                <p className="font-bold text-gray-900">{review.author}</p>
                <p className="text-sm text-gray-500">{review.date}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
