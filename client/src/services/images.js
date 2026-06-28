export const categoryImages = {
  vegetables: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?w=400&h=300&fit=crop',
  fruits: 'https://images.unsplash.com/photo-1619566636858-adf3ef46400b?w=400&h=300&fit=crop',
  grains: 'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=400&h=300&fit=crop',
  dairy: 'https://images.unsplash.com/photo-1628088062854-d1870b4553da?w=400&h=300&fit=crop',
  meat: 'https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?w=400&h=300&fit=crop',
  other: 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=400&h=300&fit=crop'
};

export const productImages = {
  tomatoes: 'https://images.unsplash.com/photo-1546470427-0d4db154ceb8?w=400&h=300&fit=crop',
  onions: 'https://images.unsplash.com/photo-1618512496248-a09fe1109789?w=400&h=300&fit=crop',
  potatoes: 'https://images.unsplash.com/photo-1518977676601-b53f82ber55?w=400&h=300&fit=crop',
  mango: 'https://images.unsplash.com/photo-1553279768-865429fa0078?w=400&h=300&fit=crop',
  rice: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?w=400&h=300&fit=crop',
  banana: 'https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=400&h=300&fit=crop',
  wheat: 'https://images.unsplash.com/photo-1437252611977-07f74518abd7?w=400&h=300&fit=crop',
  milk: 'https://images.unsplash.com/photo-1550583724-b2692b85b150?w=400&h=300&fit=crop',
  default: 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=400&h=300&fit=crop'
};

export const heroImage = 'https://images.unsplash.com/photo-1500937386664-56d1dfef3854?w=1200&h=600&fit=crop';

export const featureImages = {
  fresh: 'https://images.unsplash.com/photo-1464226184884-fa280b87c399?w=200&h=200&fit=crop',
  supply: 'https://images.unsplash.com/photo-1553413077-190dd305871c?w=200&h=200&fit=crop',
  chat: 'https://images.unsplash.com/photo-1577563908411-5077b6dc7624?w=200&h=200&fit=crop',
  analytics: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=200&h=200&fit=crop'
};

export function getProductImage(name, category) {
  const lowerName = name.toLowerCase();
  if (lowerName.includes('tomato')) return productImages.tomatoes;
  if (lowerName.includes('onion')) return productImages.onions;
  if (lowerName.includes('potato')) return productImages.potatoes;
  if (lowerName.includes('mango')) return productImages.mango;
  if (lowerName.includes('rice')) return productImages.rice;
  if (lowerName.includes('banana')) return productImages.banana;
  if (lowerName.includes('wheat')) return productImages.wheat;
  if (lowerName.includes('milk')) return productImages.milk;
  return categoryImages[category] || productImages.default;
}
