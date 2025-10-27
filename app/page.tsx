'use client'

import Hero from '@/components/home/Hero'
import Features from '@/components/home/Features'
import Specialties from '@/components/home/Specialties'

export default function Home() {
  return (
    <div className="min-h-screen">
      <Hero />
      <Features />
      <Specialties />
    </div>
  )
}
