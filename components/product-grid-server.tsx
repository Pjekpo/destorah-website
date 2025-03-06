import { getProducts } from "@/lib/products";
import ProductGrid from "./product-grid";
import { Product } from "@/types/product";

export default async function ProductGridServer() {
  let products: Product[] = await getProducts();
  products = products.map((product) => ({
    ...product,
    amount: product.amount ? product.amount : "",
  }));

  return <ProductGrid products={products} />;
}