export interface Category {
  id: string;
  name: string;
}

export interface Benefits {
  items: string[];
}

export interface Product {
  id: string;
  name: string;
  description: string;
  benefits: Benefits; 
  amount?: string; // Make amount optional
  price: number;
  imageUrl: string;
  categoryId: string;
  stock: number;
  category: Category;
}