'use client'

import { motion } from 'framer-motion'
import { ChefHat, Clock, Award, Heart } from 'lucide-react'

const features = [
  {
    icon: ChefHat,
    title: 'Expert Chefs',
    description: 'Michelin-starred chefs crafting culinary masterpieces',
  },
  {
    icon: Clock,
    title: 'Fresh Daily',
    description: 'Locally sourced ingredients prepared fresh every day',
  },
  {
    icon: Award,
    title: 'Award Winning',
    description: 'Recognized for excellence in fine dining',
  },
  {
    icon: Heart,
    title: 'Made with Love',
    description: 'Every dish prepared with passion and care',
  },
]

export default function Features() {
  return (
    <section className="section-container bg-gray-50">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {features.map((feature, index) => (
          <motion.div
            key={feature.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1, duration: 0.5 }}
            viewport={{ once: true }}
            className="text-center p-6 bg-white rounded-xl shadow-md hover:shadow-xl transition-shadow"
          >
            <div className="inline-flex items-center justify-center w-16 h-16 bg-primary-100 text-primary-600 rounded-full mb-4">
              <feature.icon className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold mb-2 font-serif">{feature.title}</h3>
            <p className="text-gray-600">{feature.description}</p>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
