import { Product } from '../types/product';

export const mockProducts: Product[] = [
  {
    id: '1',
    name: 'Urban Black Tee',
    price: 29.99,
    image: 'https://images.unsplash.com/photo-1657016028615-0157f9e43678?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxibGFjayUyMHN0cmVldHdlYXIlMjB0c2hpcnR8ZW58MXx8fHwxNzc0NjE3NTgwfDA&ixlib=rb-4.1.0&q=80&w=1080',
    category: 'Streetwear',
    colors: ['Black', 'White', 'Gray'],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    description: 'Premium quality urban streetwear t-shirt with modern fit and comfortable fabric.',
    rating: 4.8,
    reviews: 124
  },
  {
    id: '2',
    name: 'Oversized White Tee',
    price: 34.99,
    image: 'https://images.unsplash.com/photo-1722310752951-4d459d28c678?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3aGl0ZSUyMG92ZXJzaXplZCUyMHRzaGlydHxlbnwxfHx8fDE3NzQ1OTIzMTN8MA&ixlib=rb-4.1.0&q=80&w=1080',
    category: 'Oversized',
    colors: ['White', 'Cream', 'Light Gray'],
    sizes: ['M', 'L', 'XL', 'XXL'],
    description: 'Relaxed oversized fit for the ultimate street style look.',
    rating: 4.9,
    reviews: 89
  },
  {
    id: '3',
    name: 'Graphic Color Pop',
    price: 39.99,
    image: 'https://images.unsplash.com/photo-1604046072353-85f2101d85cb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2xvcmZ1bCUyMGdyYXBoaWMlMjB0c2hpcnR8ZW58MXx8fHwxNzc0NjE4NDEwfDA&ixlib=rb-4.1.0&q=80&w=1080',
    category: 'Streetwear',
    colors: ['Multi', 'Black', 'White'],
    sizes: ['S', 'M', 'L', 'XL'],
    description: 'Bold graphic design that makes a statement.',
    rating: 4.7,
    reviews: 156
  },
  {
    id: '4',
    name: 'Minimal Essential',
    price: 27.99,
    image: 'https://images.unsplash.com/photo-1759572095329-1dcf9522762b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaW5pbWFsaXN0JTIwdHNoaXJ0JTIwZGVzaWdufGVufDF8fHx8MTc3NDYxODQxMHww&ixlib=rb-4.1.0&q=80&w=1080',
    category: 'Men',
    colors: ['Beige', 'White', 'Black'],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    description: 'Minimalist design for everyday wear.',
    rating: 4.6,
    reviews: 98
  },
  {
    id: '5',
    name: 'Urban Fashion Tee',
    price: 32.99,
    image: 'https://images.unsplash.com/photo-1635650805015-2fa50682873a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx1cmJhbiUyMHN0cmVldHdlYXIlMjBmYXNoaW9ufGVufDF8fHx8MTc3NDYxNTEwN3ww&ixlib=rb-4.1.0&q=80&w=1080',
    category: 'Streetwear',
    colors: ['Black', 'Navy', 'Olive'],
    sizes: ['S', 'M', 'L', 'XL'],
    description: 'Premium urban fashion with attitude.',
    rating: 4.9,
    reviews: 203
  },
  {
    id: '6',
    name: 'Vintage Style',
    price: 36.99,
    image: 'https://images.unsplash.com/photo-1774544012997-e4cacf780a98?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2aW50YWdlJTIwdHNoaXJ0JTIwc3R5bGV8ZW58MXx8fHwxNzc0NjE4NDExfDA&ixlib=rb-4.1.0&q=80&w=1080',
    category: 'Men',
    colors: ['Vintage Wash', 'Black', 'Blue'],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    description: 'Classic vintage-inspired design.',
    rating: 4.8,
    reviews: 142
  },
  {
    id: '7',
    name: 'Modern Mockup',
    price: 31.99,
    image: 'https://images.unsplash.com/photo-1666358085449-a10a39f33942?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjB0c2hpcnQlMjBtb2NrdXB8ZW58MXx8fHwxNzc0NjE4NDExfDA&ixlib=rb-4.1.0&q=80&w=1080',
    category: 'Women',
    colors: ['White', 'Pink', 'Lavender'],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    description: 'Modern design perfect for any occasion.',
    rating: 4.7,
    reviews: 87
  },
  {
    id: '8',
    name: 'Custom Print',
    price: 42.99,
    image: 'https://images.unsplash.com/photo-1578346021958-c58829af708b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjdXN0b20lMjBwcmludGVkJTIwdHNoaXJ0fGVufDF8fHx8MTc3NDYxODQxMnww&ixlib=rb-4.1.0&q=80&w=1080',
    category: 'Streetwear',
    colors: ['Black', 'White', 'Navy'],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    description: 'High-quality custom printed design.',
    rating: 5.0,
    reviews: 267
  }
];
