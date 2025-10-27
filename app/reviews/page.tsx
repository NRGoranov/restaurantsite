'use client'

import ReviewsHeader from '@/components/reviews/ReviewsHeader'
import ReviewsList from '@/components/reviews/ReviewsList'
import ReviewForm from '@/components/reviews/ReviewForm'

export default function ReviewsPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <ReviewsHeader />
      <div className="section-container">
        <ReviewsList />
        <ReviewForm />
      </div>
    </div>
  )
}
