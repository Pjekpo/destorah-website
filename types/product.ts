export interface Category {
  id: string;
  name: string;
}

export interface Product {
  id: string;
  name: string;
  description: string | null;
  amount?: string; // Make amount optional
  price: number;
  imageUrl: string;
  categoryId: string;
  stock: number;
  category: Category;
}