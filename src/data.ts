/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { MenuItem, BusinessHours, ReviewItem } from './types';

export const CAFE_INFO = {
  name: 'Bento Caafe',
  tagline: 'Crafted Bento & Ceremonial Tea',
  subtitle: 'A serene corner of Japanese culinary tradition, reinvented for modern tastes.',
  about: 'At Bento Caafe, we unite the precision of Japanese bento curation with the meditative quality of tea ceremonies. Located in the heart of the cultural district, our space is designed as a minimalist sanctuary where every ingredient is selected for balance, freshness, and seasonal synergy.',
  whatsappNumber: '+15550198273', // Mock or customizable
  phone: '+1 (555) 019-8273',
  email: 'hello@bentocaafe.com',
  address: '427 Serenity Way, Minimal District, Metro City',
  googleMapsUrl: 'https://maps.google.com/?q=Bento+Caafe',
  coordinates: { lat: 37.7749, lng: -122.4194 }
};

export const BUSINESS_HOURS: BusinessHours[] = [
  { day: 'Monday', open: '08:00', close: '20:00', isClosed: false },
  { day: 'Tuesday', open: '08:00', close: '20:00', isClosed: false },
  { day: 'Wednesday', open: '08:00', close: '20:00', isClosed: false },
  { day: 'Thursday', open: '08:00', close: '21:00', isClosed: false },
  { day: 'Friday', open: '08:00', close: '22:00', isClosed: false },
  { day: 'Saturday', open: '09:00', close: '22:00', isClosed: false },
  { day: 'Sunday', open: '09:00', close: '20:00', isClosed: false },
];

export const MENU_ITEMS: MenuItem[] = [
  {
    id: 'b1',
    name: 'Signature Teriyaki Chicken Bento',
    jpName: '照り焼きチキン弁当',
    description: 'Tender sous-vide chicken glazed in micro-batch teriyaki, served over premium Niigata Koshihikari rice, soft tamagoyaki, marinated lotus root, and house pickled red cabbage.',
    price: 16.5,
    category: 'bento',
    image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&q=80&w=600',
    dietaryTags: ['Chef Special', 'Nut Free'],
    isPopular: true
  },
  {
    id: 'b2',
    name: 'Saikyo Miso Salmon Bento',
    jpName: '西京焼き鮭弁当',
    description: 'Line-caught Atlantic salmon marinated in sweet white Kyoto miso for 48 hours, broiled to a caramel finish, charred edamame, seaweed salad, and sweet potato tempura.',
    price: 19.5,
    category: 'bento',
    image: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&q=80&w=600',
    dietaryTags: ['Gluten-Free', 'High Protein'],
    isPopular: true
  },
  {
    id: 'b3',
    name: 'Crispy Tofu & Shiitake Bento',
    jpName: '豆腐と椎茸弁当',
    description: 'Lightly fried silken tofu, organic braised shiitake mushrooms, toasted black sesame sauce, roasted sweet potato, sesame-marinated spinach, and short-grain brown rice.',
    price: 15.0,
    category: 'bento',
    image: 'https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&q=80&w=600',
    dietaryTags: ['Vegan', 'Gluten-Free'],
    isPopular: false
  },
  {
    id: 'b4',
    name: 'Kurobuta Pork Tonkatsu Bento',
    jpName: '黒豚とんかつ弁当',
    description: 'Crispy panko-breaded Kurobuta heritage pork cutlet, finely shredded cabbage, spicy stone-ground mustard, house tonkatsu reduction, steamed rice, and seasoned edamame.',
    price: 18.0,
    category: 'bento',
    image: 'https://images.unsplash.com/photo-1582450871972-ab5ca641643d?auto=format&fit=crop&q=80&w=600',
    dietaryTags: ['Crispy'],
    isPopular: false
  },
  {
    id: 's1',
    name: 'Sakura Bluefin Tuna Roll',
    jpName: '桜マグロロール',
    description: 'Spicy bluefin tuna and sliced Haas avocado wrapped in seaweed, topped with hand-cut fresh salmon, micro coriander, and a citrusy house-crafted yuzu ponzu glaze.',
    price: 14.5,
    category: 'sushi',
    image: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&q=80&w=600',
    dietaryTags: ['Spicy', 'Seafood'],
    isPopular: true
  },
  {
    id: 's2',
    name: 'Kyoto Charcoal Unagi Roll',
    jpName: 'うなぎ炭火焼きロール',
    description: 'Snow crab salad, creamy avocado, and cucumber, topped with charcoal-grilled freshwater eel, sweet caramelized kabayaki drizzle, and toasted gold sesame seeds.',
    price: 16.0,
    category: 'sushi',
    image: 'https://images.unsplash.com/photo-1611143669185-af224c5e3252?auto=format&fit=crop&q=80&w=600',
    dietaryTags: ['Rich Seafood'],
    isPopular: false
  },
  {
    id: 's3',
    name: 'Garden Green Futomaki',
    jpName: '太巻きベジタブル',
    description: 'Crispy asparagus tempura, pickled yellow daikon radish (takuan), ribbon cucumber, avocado, and organic field greens rolled with black rice and sesame seasoning.',
    price: 12.0,
    category: 'sushi',
    image: 'https://images.unsplash.com/photo-1553621042-f6e147245754?auto=format&fit=crop&q=80&w=600',
    dietaryTags: ['Vegan'],
    isPopular: false
  },
  {
    id: 'v1',
    name: 'Ceremonial Uji Matcha Latte',
    jpName: '宇治抹茶ラテ',
    description: 'Premium grade stone-ground matcha sourced from Uji, Kyoto. Whisked by hand to create rich foam, combined with creamy dairy or oat milk and a touch of wild honey.',
    price: 6.5,
    category: 'beverages',
    image: 'https://images.unsplash.com/photo-1536256263959-770b48d82b0a?auto=format&fit=crop&q=80&w=600',
    dietaryTags: ['Organic', 'Staff Favorite'],
    isPopular: true
  },
  {
    id: 'v2',
    name: 'Cold Drip Hojicha Tea',
    jpName: '冷茶ほうじ茶',
    description: 'Slow-dripped for 12 hours over ice. This roasted green tea yields an incredibly sweet, nutty, chocolate-like finish with near-zero bitterness and minimal caffeine.',
    price: 5.5,
    category: 'beverages',
    image: 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&q=80&w=600',
    dietaryTags: ['Sugar-Free', 'Vegan'],
    isPopular: false
  },
  {
    id: 'v3',
    name: 'Yuzu Elderflower Tonic',
    jpName: '柚子トニック',
    description: 'Effervescent Japanese yuzu citrus nectar, artisanal elderflower blossom extract, sparkling water, served cold over block ice with fresh sweet mint sprigs.',
    price: 7.0,
    category: 'beverages',
    image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&q=80&w=600',
    dietaryTags: ['Refreshing', 'Vegan'],
    isPopular: true
  },
  {
    id: 'd1',
    name: 'Black Sesame Panna Cotta',
    jpName: '黒胡麻プリン',
    description: 'Silky, aromatic roasted black sesame panna cotta layer, topped with a micro-thin gold leaf, crispy black sesame tuile, and a salted caramel dashi reduction.',
    price: 8.5,
    category: 'desserts',
    image: 'https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?auto=format&fit=crop&q=80&w=600',
    dietaryTags: ['House Special'],
    isPopular: true
  },
  {
    id: 'd2',
    name: 'Premium Matcha Rice Mochi',
    jpName: '抹茶餅アイス',
    description: 'Sweet, chewy pounded glutinous rice cakes filled with velvety Uji green tea gelato, lightly dusted with organic matcha powder and sweet red bean garnish.',
    price: 6.0,
    category: 'desserts',
    image: 'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?auto=format&fit=crop&q=80&w=600',
    dietaryTags: ['Gluten-Free', 'Vegetarian'],
    isPopular: false
  }
];

export const GOOGLE_REVIEWS: ReviewItem[] = [
  {
    id: 'r1',
    author: 'Haruto Sato',
    rating: 5,
    date: '3 weeks ago',
    comment: 'The Miso Salmon Bento is exquisite. Texture is perfect, salmon melts in your mouth. The matcha latte is whisked properly, not grainy. Outstanding minimalist aesthetic.',
    source: 'Google Business Profile'
  },
  {
    id: 'r2',
    author: 'Elena Rostova',
    rating: 5,
    date: '1 month ago',
    comment: 'Absolutely love the calm, architectural design. Great place to focus or have a quiet conversation. The Tofu Bento is incredibly flavorful and beautifully presented.',
    source: 'Google Business Profile'
  },
  {
    id: 'r3',
    author: 'Michael Chen',
    rating: 5,
    date: '2 months ago',
    comment: 'By far the highest quality bento in the city. The attention to detail in packaging and food composition is incredible. WhatsApp preorder is super smooth!',
    source: 'Google Business Profile'
  }
];
