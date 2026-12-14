import type { Product, ProductCategory } from "@/types";

export const CATEGORIES: ("All" | ProductCategory)[] = [
  "All",
  "Electronics",
  "Clothing",
  "Home",
];

export const products: Product[] = [
  {
    id: "running-shoes",
    name: "Running Shoes",
    price: 99,
    category: "Clothing",
    image: "/images/running-shoes.jpg",
    rating: 4.5,
    description:
      "Lightweight breathable mesh running shoes with cushioned midsole for daily training.",
  },
  {
    id: "wireless-headphones",
    name: "Wireless Headphones",
    price: 149,
    category: "Electronics",
    image: "/images/wireless-headphones.jpg",
    rating: 4.6,
    description:
      "Over-ear wireless headphones delivering balanced audio and all-day battery life.",
  },
  {
    id: "backpack",
    name: "Backpack",
    price: 129,
    category: "Home",
    image: "/images/backpack.jpg",
    rating: 4.4,
    description:
      "Minimalist water-resistant everyday backpack with a padded 15-inch laptop sleeve.",
  },
  {
    id: "smartwatch",
    name: "Smartwatch",
    price: 249,
    category: "Electronics",
    image: "/images/smartwatch.jpg",
    rating: 4.7,
    description:
      "Fitness and notification smartwatch with crisp display and multi-day battery.",
  },
  {
    id: "sunglasses",
    name: "Sunglasses",
    price: 149,
    category: "Clothing",
    image: "/images/sunglasses.jpg",
    rating: 4.3,
    description:
      "Classic polarized matte-black frame sunglasses with UV400 lens protection.",
  },
  {
    id: "digital-camera",
    name: "Digital Camera",
    price: 499,
    category: "Electronics",
    image: "/images/digital-camera.jpg",
    rating: 4.8,
    description:
      "Compact mirrorless digital camera with 24MP sensor and crisp 4K video capture.",
  },
  {
    id: "t-shirt",
    name: "T-shirt",
    price: 29,
    category: "Clothing",
    image: "/images/t-shirt.jpg",
    rating: 4.2,
    description:
      "Soft combed-cotton crew-neck t-shirt with a relaxed, breathable everyday fit.",
  },
  {
    id: "smartphone",
    name: "Smartphone",
    price: 699,
    category: "Electronics",
    image: "/images/smartphone.jpg",
    rating: 4,
    description:
      "Sleek 6.5-inch display smartphone with dual-lens camera and all-day battery.",
    featured: true,
  },
];
