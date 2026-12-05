import { Product } from "@/types/product";

// Destorah's product catalogue. Shown when the store backend is not
// configured (NEXT_PUBLIC_BACKEND_URL / NEXT_PUBLIC_STORE_ID), which is the
// live setup. Prices are in Naira.
export const Mockproducts: Product[] = [
  {
    id: "palm-oil",
    name: "Palm Oil",
    description:
      "Pure red palm oil from Nigeria. Rich colour and authentic taste for soups, stews and jollof.",
    benefits: {
      items: [
        "Pure red palm oil.",
        "Bottled for freshness.",
        "Authentic Nigerian taste.",
      ],
    },
    amount: "1 Litre",
    price: "3500",
    imageUrl: "/products/palm-oil.webp",
    stock: "30",
    category: "Oil & Condiments",
    reviews: [],
  },
  {
    id: "cassava-dough",
    name: "Cassava Dough (Fufu)",
    description:
      "Ready-to-cook cassava dough for making soft, smooth fufu at home. Keep frozen.",
    benefits: {
      items: [
        "Ready to cook.",
        "Smooth fufu every time.",
        "Keep frozen.",
      ],
    },
    amount: "1kg",
    price: "3000",
    imageUrl: "/products/cassava-dough.webp",
    stock: "30",
    category: "Grain & Staple",
    reviews: [],
  },
  {
    id: "cassava-chunk",
    name: "Cassava Chunk",
    description:
      "Peeled cassava chunks, cut and packed ready to cook. Keep frozen.",
    benefits: {
      items: [
        "Peeled and cut.",
        "Ready to cook.",
        "Keep frozen.",
      ],
    },
    price: "4000",
    imageUrl: "/products/cassava-chunk.webp",
    stock: "30",
    category: "Grain & Staple",
    reviews: [],
  },
  {
    id: "crayfish",
    name: "Crayfish",
    description:
      "Locally sourced, ground crayfish for soups and stews. Resealable pouch.",
    benefits: {
      items: [
        "Locally sourced.",
        "Ground and ready to use.",
        "Resealable pouch.",
      ],
    },
    amount: "150g",
    price: "4500",
    imageUrl: "/products/crayfish.webp",
    stock: "30",
    category: "Seafood & Protein",
    reviews: [],
  },
];
