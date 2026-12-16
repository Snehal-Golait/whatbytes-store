export type Category = "electronics" | "clothing" | "home";

export interface Product {
  id: string;
  title: string;
  price: number;
  category: Category;
  brand: string;
  rating: number;
  reviewCount: number;
  description: string;
  image: string;
  featured?: boolean;
}

export const CATEGORIES: { value: Category; label: string }[] = [
  { value: "electronics", label: "Electronics" },
  { value: "clothing", label: "Clothing" },
  { value: "home", label: "Home" },
];

export const BRANDS = ["Stridex", "Nova", "Aurora", "Urban"] as const;

export const PRICE_MIN = 0;
export const PRICE_MAX = 1000;

export const PRODUCTS: Product[] = [
  { id: "1", title: "Running Shoes", price: 99, category: "clothing", brand: "Stridex", rating: 4.5, reviewCount: 214,
    description: "Lightweight breathable running shoes with a cushioned sole and a grippy outsole built for daily miles.", image: "/products/shoes.svg" },
  { id: "2", title: "Wireless Headphones", price: 199, category: "electronics", brand: "Nova", rating: 4.6, reviewCount: 389,
    description: "Over-ear Bluetooth headphones with active noise cancellation and up to 30 hours of battery life.", image: "/products/headphones.svg" },
  { id: "3", title: "Backpack", price: 129, category: "home", brand: "Urban", rating: 4.3, reviewCount: 98,
    description: "Water-resistant everyday backpack with a padded laptop sleeve and plenty of organised storage.", image: "/products/backpack.svg" },
  { id: "4", title: "Smartwatch", price: 249, category: "electronics", brand: "Aurora", rating: 4.4, reviewCount: 156,
    description: "Fitness-focused smartwatch with heart-rate tracking, GPS, sleep insights and a week-long battery.", image: "/products/smartwatch.svg" },
  { id: "5", title: "Sunglasses", price: 149, category: "clothing", brand: "Urban", rating: 4.2, reviewCount: 77,
    description: "Polarised UV400 sunglasses with a lightweight frame and scratch-resistant lenses.", image: "/products/sunglasses.svg" },
  { id: "6", title: "Digital Camera", price: 499, category: "electronics", brand: "Nova", rating: 4.7, reviewCount: 132,
    description: "24MP mirrorless digital camera with 4K video, fast autofocus and built-in Wi-Fi sharing.", image: "/products/camera.svg" },
  { id: "7", title: "T-shirt", price: 29, category: "clothing", brand: "Stridex", rating: 4.1, reviewCount: 305,
    description: "Soft 100% cotton crew-neck t-shirt with a relaxed fit that gets better with every wash.", image: "/products/tshirt.svg" },
  { id: "8", title: "Smartphone", price: 699, category: "electronics", brand: "Aurora", rating: 4.5, reviewCount: 521, featured: true,
    description: "Flagship smartphone with a bright OLED display, all-day battery and a pro-grade dual camera system.", image: "/products/smartphone.svg" },
];

export const getProduct = (id: string) => PRODUCTS.find((p) => p.id === id);

export const formatPrice = (n: number) =>
  "$" + n.toLocaleString("en-US", { minimumFractionDigits: Number.isInteger(n) ? 0 : 2, maximumFractionDigits: 2 });
