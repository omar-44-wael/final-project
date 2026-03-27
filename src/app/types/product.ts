export interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
  category: string;
  colors: string[];
  sizes: string[];
  description: string;
  rating: number;
  reviews: number;
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedColor: string;
  selectedSize: string;
}

export interface CustomDesign {
  elements: DesignElement[];
  shirtColor: string;
}

export interface DesignElement {
  id: string;
  type: 'text' | 'image';
  content: string;
  x: number;
  y: number;
  rotation: number;
  scale: number;
  fontSize?: number;
  fontFamily?: string;
  color?: string;
}
