export interface VariantOption {
  label: string;
  value: string;
}

export interface SKU {
  id: string;
  color: string;
  capacity: string;
  price: number;
  stock: number;
  image: string;
}

export interface Product {
  id: string;
  name: string;
  description: string;
  colors: VariantOption[];
  capacities: VariantOption[];
  skus: SKU[];
}

export interface CartItem {
  skuId: string;
  productId: string;
  productName: string;
  color: string;
  capacity: string;
  price: number;
  quantity: number;
  image: string;
}
