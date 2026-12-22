export interface OrderItem {
  productId: number;
  productName: string;
  quantity: number;
  price: number;
}

export interface Order {
  id: number;
  customerName: string;
  email: string;
  items: OrderItem[];
  totalAmount: number;
  status: "PLACED" | "CANCELLED";
  createdAt: string;
}

export interface CreateOrderInput {
  customerName: string;
  email: string;
  items: {
    productId: number;
    quantity: number;
  }[];
}