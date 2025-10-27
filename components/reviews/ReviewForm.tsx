'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Star, User, Mail } from 'lucide-react'

export default function ReviewForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    rating: 0,
    review: ''
  })
  const [hoveredRating, setHoveredRating] = useState(0)
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Here you would typically send the data to your backend
    console.log('Review submitted:', formData)
    setSubmitted(true)
    setTimeout(() => {
      setSubmitted(false)
      setFormData({ name: '', email: '', rating: 0, review: '' })
    }, 3000)
  }

  if (submitted) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="card p-12 text-center max-w-2xl mx-auto"
      >
        <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <svg className="w-10 h-10 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h3 className="heading-md mb-4">Thank You!</h3>
        <p className="text-gray-600 text-lg">
          Your review has been submitted successfully. We appreciate your feedback!
        </p>
      </motion.div>
    )
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
      className="max-w-2xl mx-auto"
    >
      <div className="text-center mb-8">
        <h2 className="heading-md mb-4">Share Your Experience</h2>
        <p className="text-gray-600">
          We'd love to hear about your visit to La Belle Cuisine
        </p>
      </div>

      <form onSubmit={handleSubmit} className="card p-8 space-y-6">
        {/* Name */}
        <div>
          <label className="flex items-center text-sm font-semibold text-gray-700 mb-2">
            <User className="w-4 h-4 mr-2" />
            Your Name
          </label>
          <input
            type="text"
            required
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all"
            placeholder="John Doe"
          />
        </div>

        {/* Email */}
        <div>
          <label className="flex items-center text-sm font-semibold text-gray-700 mb-2">
            <Mail className="w-4 h-4 mr-2" />
            Email Address
          </label>
          <input
            type="email"
            required
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all"
            placeholder="john@example.com"
          />
        </div>

        {/* Rating */}
        <div>
          <label className="flex items-center text-sm font-semibold text-gray-700 mb-3">
            <Star className="w-4 h-4 mr-2" />
            Your Rating
          </label>
          <div className="flex gap-2">
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                type="button"
                onClick={() => setFormData({ ...formData, rating: star })}
                onMouseEnter={() => setHoveredRating(star)}
                onMouseLeave={() => setHoveredRating(0)}
                className="transition-transform hover:scale-110"
              >
                <Star
                  className={`w-10 h-10 ${
                    star <= (hoveredRating || formData.rating)
                      ? 'fill-primary-500 text-primary-500'
                      : 'text-gray-300'
                  }`}
                />
              </button>
            ))}
          </div>
          {formData.rating > 0 && (
            <p className="text-sm text-gray-600 mt-2">
              {formData.rating === 5 && "Excellent!"}
              {formData.rating === 4 && "Very Good!"}
              {formData.rating === 3 && "Good"}
              {formData.rating === 2 && "Fair"}
              {formData.rating === 1 && "Poor"}
            </p>
          )}
        </div>

        {/* Review Text */}
        <div>
          <label className="flex items-center text-sm font-semibold text-gray-700 mb-2">
            Your Review
          </label>
          <textarea
            required
            value={formData.review}
            onChange={(e) => setFormData({ ...formData, review: e.target.value })}
            rows={6}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all resize-none"
            placeholder="Tell us about your experience at La Belle Cuisine..."
          />
        </div>

        {/* Submit Button */}
        <motion.button
          type="submit"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="w-full btn-primary"
          disabled={formData.rating === 0}
        >
          Submit Review
        </motion.button>

        <p className="text-sm text-gray-500 text-center">
          Your email will not be published. Required fields are marked with *
        </p>
      </form>
    </motion.div>
  )
}
