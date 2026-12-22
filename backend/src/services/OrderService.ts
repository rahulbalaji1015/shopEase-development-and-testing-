import {
  Order,
  CreateOrderInput,
  OrderItem
} from "../interfaces/Order";

import { Product } from "../interfaces/Product";

import { JsonFileRepository } from "../repositories/JsonFileRepository";

import { AppError } from "../errors/AppError";

export class OrderService {
  private orderRepository: JsonFileRepository<Order>;

  constructor(
    private productRepository: JsonFileRepository<Product>,
    orderFilePath: string
  ) {
    this.orderRepository = new JsonFileRepository<Order>(
      orderFilePath
    );
  }

  async getAllOrders(): Promise<Order[]> {
    return await this.orderRepository.readAll();
  }

  async getOrderById(id: number): Promise<Order> {
    const orders = await this.orderRepository.readAll();

    const order = orders.find(o => o.id === id);

    if (!order) {
      throw new AppError("Order not found", 404);
    }

    return order;
  }

  async createOrder(input: CreateOrderInput): Promise<Order> {
    if (!input.customerName?.trim()) {
      throw new AppError("Customer name is required", 400);
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.email)) {
      throw new AppError("Invalid email address", 400);
    }

    if (!Array.isArray(input.items) || input.items.length === 0) {
      throw new AppError("Order must contain at least one item", 400);
    }

    const products = await this.productRepository.readAll();

    const requestedIds = new Set<number>();

    for (const item of input.items) {
      if (
        !Number.isInteger(item.productId) ||
        !Number.isInteger(item.quantity) ||
        item.quantity <= 0
      ) {
        throw new AppError("Invalid order item", 400);
      }

      if (requestedIds.has(item.productId)) {
        throw new AppError("Duplicate product in order", 400);
      }

      requestedIds.add(item.productId);
    }

    const orderItems: OrderItem[] = input.items.map(item => {
      const product = products.find(
        p => p.id === item.productId
      );

      if (!product) {
        throw new AppError(
          `Product ${item.productId} not found`,
          404
        );
      }

      if (product.stock < item.quantity) {
        throw new AppError(
          `Insufficient stock for ${product.name}`,
          400
        );
      }

      return {
        productId: product.id,
        productName: product.name,
        quantity: item.quantity,
        price: product.price
      };
    });

    const totalAmount = orderItems.reduce(
      (total, item) => total + item.price * item.quantity,
      0
    );

    const orders = await this.orderRepository.readAll();

    const order: Order = {
      id: orders.length
        ? Math.max(...orders.map(o => o.id)) + 1
        : 1,
      customerName: input.customerName.trim(),
      email: input.email.trim(),
      items: orderItems,
      totalAmount,
      status: "PLACED",
      createdAt: new Date().toISOString()
    };

    // Reduce product stock after successful validation.
    const updatedProducts = products.map(product => {
      const orderedItem = input.items.find(
        item => item.productId === product.id
      );

      if (!orderedItem) return product;

      return {
        ...product,
        stock: product.stock - orderedItem.quantity
      };
    });

    await this.productRepository.writeAll(updatedProducts);
    await this.orderRepository.writeAll([...orders, order]);

    return order;
  }
}