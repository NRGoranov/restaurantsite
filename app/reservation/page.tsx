'use client'

import ReservationForm from '@/components/reservation/ReservationForm'
import ReservationHeader from '@/components/reservation/ReservationHeader'

export default function ReservationPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <ReservationHeader />
      <div className="section-container">
        <div className="max-w-3xl mx-auto">
          <ReservationForm />
        </div>
      </div>
    </div>
  )
}
