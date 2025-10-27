'use client'

import GalleryGrid from '@/components/gallery/GalleryGrid'
import GalleryHeader from '@/components/gallery/GalleryHeader'

export default function GalleryPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <GalleryHeader />
      <GalleryGrid />
    </div>
  )
}
