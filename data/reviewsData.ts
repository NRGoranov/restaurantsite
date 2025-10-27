export interface Review {
  id: string
  author: string
  avatar?: string
  rating: number
  text: string
  date: string
}

export const reviewsData: Review[] = [
  {
    id: 'review1',
    author: 'Sarah Johnson',
    rating: 5,
    text: 'Absolutely phenomenal experience! The food was exquisite, the ambiance was perfect, and the service was impeccable. The wagyu ribeye melted in my mouth. Will definitely be back!',
    date: 'October 1, 2025',
  },
  {
    id: 'review2',
    author: 'Michael Chen',
    rating: 5,
    text: 'Best dining experience in the city. The chef\'s attention to detail is remarkable. Every dish was a work of art. The wine pairing recommendations were spot on.',
    date: 'September 28, 2025',
  },
  {
    id: 'review3',
    author: 'Emma Davis',
    rating: 5,
    text: 'Celebrated our anniversary here and it was magical. The private dining area provided the perfect intimate setting. The truffle risotto was to die for!',
    date: 'September 25, 2025',
  },
  {
    id: 'review4',
    author: 'James Wilson',
    rating: 4,
    text: 'Excellent food and atmosphere. The only reason for 4 stars instead of 5 is the wait time, but it was worth it. The lobster bisque was incredible.',
    date: 'September 20, 2025',
  },
  {
    id: 'review5',
    author: 'Olivia Martinez',
    rating: 5,
    text: 'From start to finish, everything was perfect. The staff went above and beyond to accommodate our dietary restrictions. The vegetarian options were creative and delicious.',
    date: 'September 15, 2025',
  },
  {
    id: 'review6',
    author: 'Robert Taylor',
    rating: 5,
    text: 'Five stars all the way! Brought clients here for a business dinner and they were thoroughly impressed. The service was discreet yet attentive. Will be our go-to place.',
    date: 'September 10, 2025',
  },
  {
    id: 'review7',
    author: 'Sophia Anderson',
    rating: 5,
    text: 'The chocolate lava cake changed my life! Seriously though, every course was exceptional. The sommelier\'s expertise really enhanced our meal.',
    date: 'September 5, 2025',
  },
  {
    id: 'review8',
    author: 'Daniel Brown',
    rating: 4,
    text: 'Great food and beautiful presentation. The salmon was cooked perfectly. Slightly pricey but you get what you pay for - quality in every aspect.',
    date: 'September 1, 2025',
  },
  {
    id: 'review9',
    author: 'Isabella Garcia',
    rating: 5,
    text: 'An unforgettable culinary journey! The tasting menu was phenomenal - each dish better than the last. Can\'t wait to bring my family here.',
    date: 'August 28, 2025',
  },
]
