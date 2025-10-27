export interface GalleryImage {
  id: string
  src: string
  alt: string
  title: string
  description: string
  category: 'food' | 'interior' | 'events'
}

export const galleryImages: GalleryImage[] = [
  // Food Images
  {
    id: 'food1',
    src: 'https://images.unsplash.com/photo-1558030006-450675393462?w=1200&h=800&fit=crop',
    alt: 'Gourmet steak',
    title: 'Prime Ribeye',
    description: 'Perfectly aged and grilled to perfection',
    category: 'food'
  },
  {
    id: 'food2',
    src: 'https://images.unsplash.com/photo-1559847844-5315695dadae?w=1200&h=800&fit=crop',
    alt: 'Fresh seafood',
    title: 'Ocean Delicacies',
    description: 'Daily catch from local fishermen',
    category: 'food'
  },
  {
    id: 'food3',
    src: 'https://images.unsplash.com/photo-1645112411341-6c4fd023714a?w=1200&h=800&fit=crop',
    alt: 'Pasta dish',
    title: 'Handmade Pasta',
    description: 'Fresh pasta made daily in our kitchen',
    category: 'food'
  },
  {
    id: 'food4',
    src: 'https://images.unsplash.com/photo-1624353365286-3f8d62daad51?w=1200&h=800&fit=crop',
    alt: 'Chocolate dessert',
    title: 'Chocolate Paradise',
    description: 'Decadent chocolate creations',
    category: 'food'
  },
  {
    id: 'food5',
    src: 'https://images.unsplash.com/photo-1485921325833-c519f76c4927?w=1200&h=800&fit=crop',
    alt: 'Salmon dish',
    title: 'Atlantic Salmon',
    description: 'Pan-seared with herb butter',
    category: 'food'
  },
  {
    id: 'food6',
    src: 'https://images.unsplash.com/photo-1608897013039-887f21d8c804?w=1200&h=800&fit=crop',
    alt: 'Burrata cheese',
    title: 'Fresh Burrata',
    description: 'With heirloom tomatoes and basil',
    category: 'food'
  },

  // Interior Images
  {
    id: 'interior1',
    src: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1200&h=800&fit=crop',
    alt: 'Restaurant interior',
    title: 'Main Dining Room',
    description: 'Elegant ambiance for fine dining',
    category: 'interior'
  },
  {
    id: 'interior2',
    src: 'https://images.unsplash.com/photo-1600891964092-4316c288032e?w=1200&h=800&fit=crop',
    alt: 'Private dining',
    title: 'Private Dining Area',
    description: 'Intimate space for special occasions',
    category: 'interior'
  },
  {
    id: 'interior3',
    src: 'https://images.unsplash.com/photo-1572116469696-31de0f17cc34?w=1200&h=800&fit=crop',
    alt: 'Bar area',
    title: 'Cocktail Bar',
    description: 'Artisan cocktails and fine wines',
    category: 'interior'
  },
  {
    id: 'interior4',
    src: 'https://images.unsplash.com/photo-1533777857889-4be7c70b33f7?w=1200&h=800&fit=crop',
    alt: 'Outdoor seating',
    title: 'Terrace Dining',
    description: 'Al fresco dining experience',
    category: 'interior'
  },
  {
    id: 'interior5',
    src: 'https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=1200&h=800&fit=crop',
    alt: 'Kitchen view',
    title: 'Open Kitchen',
    description: 'Watch our chefs at work',
    category: 'interior'
  },

  // Events Images
  {
    id: 'event1',
    src: 'https://images.unsplash.com/photo-1519167758481-83f29da8c9c0?w=1200&h=800&fit=crop',
    alt: 'Wedding event',
    title: 'Wedding Reception',
    description: 'Memorable celebrations',
    category: 'events'
  },
  {
    id: 'event2',
    src: 'https://images.unsplash.com/photo-1511578314322-379afb476865?w=1200&h=800&fit=crop',
    alt: 'Corporate event',
    title: 'Corporate Gathering',
    description: 'Professional event hosting',
    category: 'events'
  },
  {
    id: 'event3',
    src: 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=1200&h=800&fit=crop',
    alt: 'Wine tasting',
    title: 'Wine Tasting Evening',
    description: 'Curated wine experiences',
    category: 'events'
  },
  {
    id: 'event4',
    src: 'https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=1200&h=800&fit=crop',
    alt: 'Chef demonstration',
    title: 'Cooking Class',
    description: 'Learn from our expert chefs',
    category: 'events'
  },
]
