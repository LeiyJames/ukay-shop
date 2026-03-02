import { defineStore } from 'pinia'
import { ref } from 'vue'

export interface Product {
  id: string;
  title: string;
  description: string;
  images: string[];
  condition: 'Mint' | 'Excellent' | 'Good' | 'Fair';
  conditionExplanation: string;
  exactMeasurements: string;
  fabricMaterial: string;
  brandName: string;
  originalPrice?: number;
  price: number;
  stockStatus: number;
  category: string;
  subcategory: string;
  isVintage: boolean;
  isFeatured: boolean;
  isRareFind: boolean;
  isUnder20: boolean;
  dateAdded: string;
  size: string;
}

export const useProductStore = defineStore('products', () => {
  const products = ref<Product[]>([
    {
      id: '1',
      title: 'Vintage Denim Jacket 90s',
      description: 'Authentic 90s denim jacket with natural fading. A timeless piece that gets better with time.',
      images: ['https://picsum.photos/seed/denimjacket/800/800', 'https://picsum.photos/seed/denimjacketback/800/800'],
      condition: 'Excellent',
      conditionExplanation: 'Minor natural fading, no tears or stains. Buttons are fully intact.',
      exactMeasurements: 'Chest: 44", Length: 26", Sleeve: 25"',
      fabricMaterial: '100% Cotton Denim',
      brandName: 'Levi\'s',
      originalPrice: 4500,
      price: 1800,
      stockStatus: 1,
      category: 'Men',
      subcategory: 'Jackets',
      isVintage: true,
      isFeatured: true,
      isRareFind: false,
      isUnder20: false,
      dateAdded: '2023-10-01T00:00:00Z',
      size: 'L'
    },
    {
      id: '2',
      title: 'Cottagecore Floral Midi Dress',
      description: 'Beautiful flowing midi dress perfect for summer picnics.',
      images: ['https://picsum.photos/seed/vintagefloraldress/800/800', 'https://picsum.photos/seed/vintagefloraldressback/800/800'],
      condition: 'Mint',
      conditionExplanation: 'Looks brand new, no signs of wear.',
      exactMeasurements: 'Bust: 36", Waist: 28", Length: 45"',
      fabricMaterial: 'Viscose Blend',
      brandName: 'Handmade Vintage',
      originalPrice: 2000,
      price: 850,
      stockStatus: 1,
      category: 'Women',
      subcategory: 'Dresses',
      isVintage: true,
      isFeatured: true,
      isRareFind: true,
      isUnder20: true,
      dateAdded: '2023-10-05T00:00:00Z',
      size: 'M'
    },
    {
      id: '3',
      title: 'Retro Leather Messenger Bag',
      description: 'Distressed genuine leather bag from the 1980s. Incredible patina and durability.',
      images: ['https://picsum.photos/seed/vintageleatherbag/800/800', 'https://picsum.photos/seed/vintageleatherbagback/800/800'],
      condition: 'Good',
      conditionExplanation: 'Beautifully aged leather with some scuffs that add character. Hardware is slightly oxidized.',
      exactMeasurements: '14" x 10" x 4"',
      fabricMaterial: 'Genuine Leather, Brass Hardware',
      brandName: 'Unknown Artisan',
      price: 2200,
      stockStatus: 1,
      category: 'Vintage',
      subcategory: 'Accessories',
      isVintage: true,
      isFeatured: false,
      isRareFind: true,
      isUnder20: false,
      dateAdded: '2023-10-10T00:00:00Z',
      size: 'OS'
    },
    {
      id: '4',
      title: 'Corduroy Oversized Shirt',
      description: 'Warm, cozy mustard yellow corduroy shirt. Soft texture and relaxed fit.',
      images: ['https://picsum.photos/seed/corduroyshirt/800/800', 'https://picsum.photos/seed/corduroyshirtback/800/800'],
      condition: 'Excellent',
      conditionExplanation: 'No thinning of the corduroy ribs. Color is vibrant.',
      exactMeasurements: 'Chest: 50", Length: 30", Sleeve: 23"',
      fabricMaterial: 'Cotton Corduroy',
      brandName: 'Polo Ralph Lauren',
      originalPrice: 3500,
      price: 1100,
      stockStatus: 1,
      category: 'Men',
      subcategory: 'Shirts',
      isVintage: false,
      isFeatured: true,
      isRareFind: false,
      isUnder20: false,
      dateAdded: '2023-10-15T00:00:00Z',
      size: 'XL'
    },
    {
      id: '5',
      title: 'Mid-Century Ceramic Vase',
      description: 'Hand-thrown olive green glazed vase. Perfect for dried flowers.',
      images: ['https://picsum.photos/seed/retroceramicvase/800/800', 'https://picsum.photos/seed/retroceramicvaseback/800/800'],
      condition: 'Excellent',
      conditionExplanation: 'No chips or cracks. Glaze is flawless.',
      exactMeasurements: 'Height: 10", Diameter: 5"',
      fabricMaterial: 'Ceramic',
      brandName: 'Local Studio',
      price: 750,
      stockStatus: 1,
      category: 'Home',
      subcategory: 'Decor',
      isVintage: true,
      isFeatured: false,
      isRareFind: true,
      isUnder20: true,
      dateAdded: '2023-10-20T00:00:00Z',
      size: 'OS'
    }
  ])

  return { products }
})
