import { MenuCategory } from '@/types/menu'

export const menuData: MenuCategory[] = [
  {
    id: 'appetizers',
    name: 'Appetizers',
    description: 'Start your culinary journey with our exquisite selection of starters',
    items: [
      {
        id: 'app1',
        name: 'Seared Scallops',
        description: 'Pan-seared scallops with cauliflower purée and crispy prosciutto',
        price: '$18',
        image: 'https://images.unsplash.com/photo-1559847844-5315695dadae?w=800&h=600&fit=crop',
        dietary: ['Gluten-Free']
      },
      {
        id: 'app2',
        name: 'Burrata & Tomatoes',
        description: 'Fresh burrata with heirloom tomatoes, basil, and aged balsamic',
        price: '$16',
        image: 'https://images.unsplash.com/photo-1608897013039-887f21d8c804?w=800&h=600&fit=crop',
        dietary: ['Vegetarian']
      },
      {
        id: 'app3',
        name: 'Beef Carpaccio',
        description: 'Thinly sliced raw beef with arugula, parmesan, and truffle oil',
        price: '$19',
        image: 'https://images.unsplash.com/photo-1595777216528-071e0127ccbf?w=800&h=600&fit=crop',
        dietary: ['Gluten-Free']
      },
      {
        id: 'app4',
        name: 'Lobster Bisque',
        description: 'Rich and creamy lobster soup with cognac and fresh herbs',
        price: '$15',
        image: 'https://images.unsplash.com/photo-1588566565463-180a5b2090d2?w=800&h=600&fit=crop',
      },
    ],
  },
  {
    id: 'mains',
    name: 'Main Courses',
    description: 'Our signature main dishes crafted to perfection',
    items: [
      {
        id: 'main1',
        name: 'Wagyu Ribeye',
        description: '14oz Japanese Wagyu ribeye with roasted vegetables and red wine jus',
        price: '$68',
        image: 'https://images.unsplash.com/photo-1558030006-450675393462?w=800&h=600&fit=crop',
        dietary: ['Gluten-Free']
      },
      {
        id: 'main2',
        name: 'Pan-Seared Salmon',
        description: 'Atlantic salmon with lemon butter sauce, asparagus, and fingerling potatoes',
        price: '$42',
        image: 'https://images.unsplash.com/photo-1485921325833-c519f76c4927?w=800&h=600&fit=crop',
        dietary: ['Gluten-Free']
      },
      {
        id: 'main3',
        name: 'Truffle Risotto',
        description: 'Creamy arborio rice with black truffle, parmesan, and wild mushrooms',
        price: '$36',
        image: 'https://images.unsplash.com/photo-1637806930600-37fa8892069d?w=800&h=600&fit=crop',
        dietary: ['Vegetarian', 'Gluten-Free']
      },
      {
        id: 'main4',
        name: 'Duck Confit',
        description: 'Slow-cooked duck leg with cherry sauce and gratin dauphinois',
        price: '$45',
        image: 'https://images.unsplash.com/photo-1600891964599-f61ba0e24092?w=800&h=600&fit=crop',
      },
      {
        id: 'main5',
        name: 'Handmade Tagliatelle',
        description: 'Fresh pasta with wild boar ragù and aged pecorino',
        price: '$34',
        image: 'https://images.unsplash.com/photo-1645112411341-6c4fd023714a?w=800&h=600&fit=crop',
      },
      {
        id: 'main6',
        name: 'Lamb Rack',
        description: 'Herb-crusted lamb rack with rosemary jus and roasted root vegetables',
        price: '$52',
        image: 'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=800&h=600&fit=crop',
        dietary: ['Gluten-Free']
      },
    ],
  },
  {
    id: 'desserts',
    name: 'Desserts',
    description: 'Sweet endings to complete your dining experience',
    items: [
      {
        id: 'des1',
        name: 'Chocolate Lava Cake',
        description: 'Warm chocolate cake with molten center, vanilla ice cream',
        price: '$12',
        image: 'https://images.unsplash.com/photo-1624353365286-3f8d62daad51?w=800&h=600&fit=crop',
        dietary: ['Vegetarian']
      },
      {
        id: 'des2',
        name: 'Crème Brûlée',
        description: 'Classic vanilla custard with caramelized sugar crust',
        price: '$10',
        image: 'https://images.unsplash.com/photo-1470124182917-cc6e71b22ecc?w=800&h=600&fit=crop',
        dietary: ['Vegetarian', 'Gluten-Free']
      },
      {
        id: 'des3',
        name: 'Tiramisu',
        description: 'Traditional Italian dessert with espresso-soaked ladyfingers',
        price: '$11',
        image: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=800&h=600&fit=crop',
        dietary: ['Vegetarian']
      },
      {
        id: 'des4',
        name: 'Seasonal Tart',
        description: 'Fresh fruit tart with pastry cream and berry coulis',
        price: '$13',
        image: 'https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?w=800&h=600&fit=crop',
        dietary: ['Vegetarian']
      },
    ],
  },
  {
    id: 'drinks',
    name: 'Beverages',
    description: 'Carefully selected wines and artisanal cocktails',
    items: [
      {
        id: 'drink1',
        name: 'Signature Cocktail',
        description: 'House-made cocktail with premium spirits and fresh ingredients',
        price: '$16',
        image: 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?w=800&h=600&fit=crop',
      },
      {
        id: 'drink2',
        name: 'Fine Red Wine',
        description: 'Premium selection from our curated wine cellar',
        price: '$18-80',
        image: 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=800&h=600&fit=crop',
      },
      {
        id: 'drink3',
        name: 'Craft Beer Selection',
        description: 'Rotating selection of local and international craft beers',
        price: '$8-12',
        image: 'https://images.unsplash.com/photo-1535958636474-b021ee887b13?w=800&h=600&fit=crop',
      },
      {
        id: 'drink4',
        name: 'Artisan Coffee',
        description: 'Espresso, cappuccino, or latte made with premium beans',
        price: '$5-7',
        image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=800&h=600&fit=crop',
      },
    ],
  },
]
