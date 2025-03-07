import { db } from "@/lib/db";
import { Product } from "@/types/product";

export async function getProducts(): Promise<Product[]> {
  // Fetch the products from your data source (e.g., database, API)
  const products: Product[] = [
    {
      id: "1",
      name: "Cassava Flour",

      description:
        "Premium quality cassava flour, Freshly processed, sifted for a smooth texture.",
      benefits: {
        items: [
          "100% Organic: No additives or preservatives.",
          "Straight from our Nigerian farm to your table.",
          "Rich Taste, Authentic traditional taste for every meal.",
        ],
      },

      amount: "2kg",
      price: 5000,
      imageUrl: "/productCassava 1.png",
      categoryId: "our-collections",
      stock: 25,
      category: { id: "our-collections", name: "Our Collections" },
    },
    {
      id: "2",
      name: "Palm Oil",
      description:
        "Premium quality red oil, Freshly processed. No additives or preservatives.",
      benefits: {
        items: [
          "100% Organic: No additives or preservatives.",
          "Straight from our Nigerian farm to your table.",
          "Rich Taste, Authentic traditional taste for every meal.",
        ],
      },

      amount: "1 Litre",
      price: 4500,
      imageUrl: "/Palm-Oil-1L 1.png",
      categoryId: "oils-spices",
      stock: 30,
      category: { id: "oils-spices", name: "Oils & Spices" },
    },
    {
      id: "3",
      name: "Cassava Paste",
      description:
        "Premium quality cassava flour, Freshly processed, sifted for a smooth texture.",
      benefits: {
        items: [
          "100% Organic: No additives or preservatives.",
          "Straight from our Nigerian farm to your table.",
          "Rich Taste, Authentic traditional taste for every meal.",
        ],
      },

      amount: "1Kg",
      price: 4500,
      imageUrl: "/fufu.png",
      categoryId: "paste",
      stock: 30,
      category: { id: "oils-spices", name: "Oils & Spices" },
    },
    {
      id: "4",
      name: "Palm oil",
      description: "Premium quality Palm Oil, Freshly processed.",
      benefits: {
        items: [
          "100% Organic: No additives or preservatives.",
          "Straight from our Nigerian farm to your table.",
          "Rich Taste, Authentic traditional taste for every meal.",
        ],
      },

      amount: "1L",
      price: 4500,
      imageUrl: "/palm oil 2.png",
      categoryId: "paste",
      stock: 30,
      category: { id: "oils-spices", name: "Oils & Spices" },
    },
    {
      id: "5",
      name: "Cassava Flour",
      description:
        "Premium quality cassava flour, Freshly processed, sifted for a smooth texture.",
      benefits: {
        items: [
          "100% Organic: No additives or preservatives.",
          "Straight from our Nigerian farm to your table.",
          "Rich Taste, Authentic traditional taste for every meal.",
        ],
      },

      amount: "2kg",
      price: 5000,
      imageUrl: "/productCassava 1.png",
      categoryId: "our-collections",
      stock: 25,
      category: { id: "our-collections", name: "Our Collections" },
    },
    {
      id: "6",
      name: "Palm Oil",
      description: "Premium quality Palm oil Freshly processed.",
      benefits: {
        items: [
          "100% Organic: No additives or preservatives.",
          "Straight from our Nigerian farm to your table.",
          "Rich Taste, Authentic traditional taste for every meal.",
        ],
      },

      amount: "1 Litre",
      price: 4500,
      imageUrl: "/Palm-Oil-1L 1.png",
      categoryId: "oils-spices",
      stock: 30,
      category: { id: "oils-spices", name: "Oils & Spices" },
    },
    {
      id: "7",
      name: "Cassava Paste",
      description:
        "Premium quality cassava flour, Freshly processed, sifted for a smooth texture.",
      benefits: {
        items: [
          "100% Organic: No additives or preservatives.",
          "Straight from our Nigerian farm to your table.",
          "Rich Taste, Authentic traditional taste for every meal.",
        ],
      },

      amount: "1Kg",
      price: 4500,
      imageUrl: "/fufu.png",
      categoryId: "paste",
      stock: 30,
      category: { id: "oils-spices", name: "Oils & Spices" },
    },
    {
      id: "8",
      name: "Palm oil",
      description:
        "Premium quality cassava red oil, Freshly processed,.",
      benefits: {
        items: [
          "100% Organic: No additives or preservatives.",
          "Straight from our Nigerian farm to your table.",
          "Rich Taste, Authentic traditional taste for every meal.",
        ],
      },

      amount: "1L",
      price: 4500,
      imageUrl: "/palm oil 2.png",
      categoryId: "paste",
      stock: 30,
      category: { id: "oils-spices", name: "Oils & Spices" },
    },
   
  ];
  return products;
}

export async function getProductById(id: string): Promise<Product | undefined> {
  const products = await getProducts();
  return products.find((product) => product.id === id);
}
