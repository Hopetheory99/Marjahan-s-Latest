import { Product, Category } from './types';

export const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Marjahan Signature Sitahar',
    description:
      'The crown jewel of our 2025 Facebook Collection. A 3-layered Sitahar in 22K hallmarked gold with Nakshi work and ruby terminals.',
    price: 1350.0,
    priceBDT: 156000,
    category: 'Necklace',
    material: '22K Hallmarked Gold, Burmese Rubies',
    images: [
      'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&q=80&w=800',
    ],
    stock: 1,
    rating: 5.0,
    reviewsCount: 45,
    isFeatured: true,
    heritageStory:
      "Forged in our Old Dhaka workshop over 180 hours. This piece represents the pinnacle of Marjahan Begum's 30-year legacy.",
  },
  {
    id: '2',
    name: 'Royal Heritage Mantasha',
    description:
      'Traditional Bengali bridal cuff bracelet. Intricate filigree work that mirrors the classic Marjahans2025 aesthetic seen on our social feed.',
    price: 720.0,
    priceBDT: 83500,
    category: 'Bracelet',
    material: '22K Hallmarked Gold',
    images: [
      'https://images.unsplash.com/photo-1573408339305-c93a02799214?auto=format&fit=crop&q=80&w=800',
    ],
    stock: 3,
    rating: 5.0,
    reviewsCount: 22,
    isFeatured: true,
  },
  {
    id: '3',
    name: 'Zomindar Polki Jhumkas',
    description:
      'Bell-shaped earrings featuring uncut diamonds and emerald droplets. A favorite for 2025 brides.',
    price: 520.0,
    priceBDT: 60300,
    category: 'Earring',
    material: '22K Gold, Polki Diamonds, Emeralds',
    images: [
      'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&q=80&w=800',
    ],
    stock: 5,
    rating: 4.9,
    reviewsCount: 112,
    isFeatured: true,
  },
  {
    id: '4',
    name: 'Dhaka Filigree Ring',
    description:
      'A delicate statement piece showcasing the lost art of Dhaka gold-wire filigree.',
    price: 210.0,
    priceBDT: 24500,
    category: 'Ring',
    material: '22K Gold',
    images: [
      'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&q=80&w=800',
    ],
    stock: 10,
    rating: 4.8,
    reviewsCount: 31,
    isFeatured: false,
  },
  {
    id: '5',
    name: 'Nawabi Rani Haar',
    description:
      'A long, majestic necklace set that drapes with the grace of the Mughal empresses.',
    price: 1850.0,
    priceBDT: 214500,
    category: 'Necklace',
    material: '22K Hallmarked Gold',
    images: [
      'https://images.unsplash.com/photo-1611085583191-a3b130a8b9f1?auto=format&fit=crop&q=80&w=800',
    ],
    stock: 1,
    rating: 5.0,
    reviewsCount: 15,
    isFeatured: true,
  },
  {
    id: '6',
    name: 'Heritage Bala Set',
    description:
      'A pair of heavy gold bangles with traditional lion-head terminals.',
    price: 980.0,
    priceBDT: 113500,
    category: 'Bangle',
    material: '22K Hallmarked Gold',
    images: [
      'https://images.unsplash.com/photo-1611652022419-a9419f74343d?auto=format&fit=crop&q=80&w=800',
    ],
    stock: 2,
    rating: 5.0,
    reviewsCount: 9,
    isFeatured: true,
  },
];

export const CATEGORIES: Category[] = [
  'All',
  'Necklace',
  'Earring',
  'Ring',
  'Bracelet',
  'Bangle',
];
