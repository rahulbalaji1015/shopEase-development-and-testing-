
import type {
  Product,
  CreateOrderInput,

} from "../types";

const API_URL =import.meta.env.VITE_API_URL || "http://localhost:5000/api";;

async function request<T>(
  endpoint: string,
  options?: RequestInit
): Promise<T> {
  const response = await fetch(`${API_URL}${endpoint}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...options?.headers
    }
  });

  const result = await response.json();

  if (!response.ok || result.success === false) {
    throw new Error(result.message || "API request failed");
  }

  return result.data as T;
}

export const getProducts = () =>
  request<Product[]>("/products");

export const createOrder = (order: CreateOrderInput) =>
  request("/orders", {
    method: "POST",
    body: JSON.stringify(order)
  });
