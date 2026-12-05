"use server";
import axios from "axios";
import { Product } from "@/types/product";
import { Mockproducts } from "@/components/mockProducts";

const BACKEND_URL = process.env.NEXT_PUBLIC_BACKEND_URL;

// Catalogue shown when the store backend is not configured or not reachable,
// so the shop never renders empty.
const FALLBACK_PRODUCTS: Product[] = Mockproducts;

export async function getProducts(
  storeId?: string
): Promise<{ success: boolean; products: Product[]; message?: string }> {
  if (!BACKEND_URL || !storeId) {
    console.warn(
      "NEXT_PUBLIC_BACKEND_URL or NEXT_PUBLIC_STORE_ID is not set; using fallback products."
    );
    return { success: true, products: FALLBACK_PRODUCTS };
  }

  try {
    const response = await axios.get<Product[]>(
      `${BACKEND_URL}/product/store/${storeId}`,
      {
        headers: { "Content-Type": "application/json" },
        timeout: 8000,
      }
    );

    const products = response.data;
    if (!Array.isArray(products) || products.length === 0) {
      return { success: true, products: FALLBACK_PRODUCTS };
    }
    return { success: true, products };
  } catch (error: any) {
    const message = axios.isAxiosError(error)
      ? error.response?.data?.message || error.message
      : "An unexpected error occurred";
    console.error("Error fetching products, using fallback:", message);
    return { success: false, products: FALLBACK_PRODUCTS, message };
  }
}

export async function getProductById(
  id: string
): Promise<{ product?: Product; products: Product[] }> {
  const { products } = await getProducts(process.env.NEXT_PUBLIC_STORE_ID);
  return { product: products.find((p) => p.id === id), products };
}
