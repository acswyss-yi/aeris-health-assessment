import { Product } from "@/types/product";

export const MOCK_PRODUCT: Product = {
  id: "prod-001",
  name: "Aeris ProBuds X1",
  description:
    "Premium wireless earbuds with active noise cancellation, spatial audio, and up to 36 hours total battery life. Featuring a custom-tuned driver for deep bass and crystal-clear highs. IPX4 water resistance keeps them safe through workouts and light rain. Seamlessly switch between devices with multipoint Bluetooth 5.3 connectivity.",
  colors: [
    { label: "Midnight Black", value: "black" },
    { label: "Pearl White", value: "white" },
    { label: "Ocean Blue", value: "blue" },
  ],
  capacities: [
    { label: "24hr Battery", value: "24hr" },
    { label: "36hr Battery", value: "36hr" },
  ],
  skus: [
    { id: "sku-bk-24", color: "black", capacity: "24hr", price: 79.99,  stock: 12, image: "/images/buds-black.jpg" },
    { id: "sku-bk-36", color: "black", capacity: "36hr", price: 99.99,  stock: 5,  image: "/images/buds-black.jpg" },
    { id: "sku-wh-24", color: "white", capacity: "24hr", price: 79.99,  stock: 0,  image: "/images/buds-white.jpg" },
    { id: "sku-wh-36", color: "white", capacity: "36hr", price: 99.99,  stock: 8,  image: "/images/buds-white.jpg" },
    { id: "sku-bl-24", color: "blue",  capacity: "24hr", price: 79.99,  stock: 3,  image: "/images/buds-blue.jpg"  },
    { id: "sku-bl-36", color: "blue",  capacity: "36hr", price: 109.99, stock: 1,  image: "/images/buds-blue.jpg"  },
  ],
};
