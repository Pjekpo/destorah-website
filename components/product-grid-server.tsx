import { getProducts } from "@/lib/products";
import ProductGrid from "./product-grid";


export default async function ProductGridServer() {
   
  const products = await getProducts();

  return <ProductGrid products={products} />;
}