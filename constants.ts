import type { Product } from './types';

export const LVP_PRODUCTS: Product[] = [
  {
    id: 'lvp1',
    name: 'Lifeproof Ocala Pine Vinyl Plank',
    imageUrl: 'https://picsum.photos/seed/lvp1/200/200',
    retailer: 'Home Depot',
    affiliateLink: '#',
    description: 'light brown Ocala Pine luxury vinyl plank flooring',
  },
  {
    id: 'lvp2',
    name: 'Pergo Grey Oak Vinyl Plank',
    imageUrl: 'https://picsum.photos/seed/lvp2/200/200',
    retailer: 'Lowe\'s',
    affiliateLink: '#',
    description: 'cool-toned grey oak luxury vinyl plank flooring',
  },
  {
    id: 'lvp3',
    name: 'Shaw Anvil Hickory Vinyl Plank',
    imageUrl: 'https://picsum.photos/seed/lvp3/200/200',
    retailer: 'Floor & Decor',
    affiliateLink: '#',
    description: 'warm, rustic hickory luxury vinyl plank flooring',
  },
];

export const HARDWOOD_PRODUCTS: Product[] = [
  {
    id: 'hw1',
    name: 'Bruce Natural Oak Hardwood',
    imageUrl: 'https://picsum.photos/seed/hw1/200/200',
    retailer: 'Wayfair',
    affiliateLink: '#',
    description: 'solid natural oak hardwood flooring with a satin finish',
  },
  {
    id: 'hw2',
    name: 'Mohawk Maple Rich Cherry Hardwood',
    imageUrl: 'https://picsum.photos/seed/hw2/200/200',
    retailer: 'Home Depot',
    affiliateLink: '#',
    description: 'engineered maple hardwood with a rich cherry stain',
  },
];

export const TILE_PRODUCTS: Product[] = [
    {
      id: 'tile1',
      name: 'Daltile Marble-Look Porcelain',
      imageUrl: 'https://picsum.photos/seed/tile1/200/200',
      retailer: 'Lowe\'s',
      affiliateLink: '#',
      description: 'large format porcelain tile with a white and grey marble look',
    },
    {
      id: 'tile2',
      name: 'Marazzi Slate Gray Ceramic',
      imageUrl: 'https://picsum.photos/seed/tile2/200/200',
      retailer: 'Floor & Decor',
      affiliateLink: '#',
      description: '12x24 inch ceramic tile in a textured slate gray color',
    },
];

export const PRODUCT_CATEGORIES: { [key: string]: Product[] } = {
    'Luxury Vinyl Plank (LVP)': LVP_PRODUCTS,
    'Hardwood': HARDWOOD_PRODUCTS,
    'Tile': TILE_PRODUCTS,
};

export const INTERIOR_STYLES = [
    'Modern Farmhouse',
    'Minimalist',
    'Industrial',
    'Bohemian',
    'Coastal',
    'Traditional',
];

export const ROOM_TYPES = [
    'Living Room',
    'Kitchen',
    'Bedroom',
    'Bathroom',
    'Dining Room',
    'Office',
];

export const FLOOR_TYPES = [
    'Carpet',
    'Hardwood',
    'Laminate',
    'Ceramic Tile',
    'Vinyl',
    'Concrete',
];
