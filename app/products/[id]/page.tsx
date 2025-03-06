import { notFound } from 'next/navigation';
import Image from 'next/image';
import { getProductById, getProducts } from '@/lib/products';
import { formatCurrency } from '@/lib/utils';

interface ProductPageProps {
  params: {
    id: string;
  };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const product = await getProductById(params.id);

  if (!product) {
    notFound();
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-4">{product.name}</h1>
      <div className="flex flex-col md:flex-row gap-8">
        <div className="w-full md:w-1/2">
          <Image
            src={product.imageUrl || '/placeholder.svg'}
            alt={product.name}
            width={500}
            height={500}
            objectFit="contain"
            className="rounded-lg"
          />
        </div>
        <div className="w-full md:w-1/2">
          <p className="text-lg mb-4">{product.description}</p>
          <p className="text-2xl font-bold mb-4">{formatCurrency(product.price)}</p>
          <p className="text-lg mb-4">Stock: {product.stock}</p>
          <p className="text-lg mb-4">Category: {product.category.name}</p>
          <button className="bg-[#F5B937] text-[#FAFAFA] text-base font-medium rounded-xl px-6 py-3 mt-4">
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}

export async function generateStaticParams() {
  const products = await getProducts();

  return products.map((product) => ({
    id: product.id.toString(),
  }));
}