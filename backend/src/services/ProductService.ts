import {
  Product,
  CreateProductInput,
  UpdateProductInput
} from "../interfaces/Product";

import { JsonFileRepository } from "../repositories/JsonFileRepository";
import { AppError } from "../errors/AppError";

export class ProductService {
  private repository: JsonFileRepository<Product>;

  constructor(filePath: string) {
    this.repository = new JsonFileRepository<Product>(filePath);
  }

  async getAllProducts(): Promise<Product[]> {
    return await this.repository.readAll();
  }

  async getProductById(id: number): Promise<Product> {
    const products = await this.repository.readAll();

    const product = products.find(p => p.id === id);

    if (!product) {
      throw new AppError("Product not found", 404);
    }

    return product;
  }

  async createProduct(input: CreateProductInput): Promise<Product> {
    this.validateProduct(input);

    const products = await this.repository.readAll();

    const product: Product = {
      id: products.length
        ? Math.max(...products.map(p => p.id)) + 1
        : 1,
      ...input
    };

    products.push(product);

    await this.repository.writeAll(products);

    return product;
  }

  async updateProduct(
    id: number,
    input: UpdateProductInput
  ): Promise<Product> {
    const products = await this.repository.readAll();

    const index = products.findIndex(p => p.id === id);

    if (index === -1) {
      throw new AppError("Product not found", 404);
    }

    const updatedProduct = {
      ...products[index],
      ...input
    };

    this.validateProduct(updatedProduct);

    products[index] = updatedProduct;

    await this.repository.writeAll(products);

    return updatedProduct;
  }

  async deleteProduct(id: number): Promise<void> {
    const products = await this.repository.readAll();

    const filteredProducts = products.filter(p => p.id !== id);

    if (filteredProducts.length === products.length) {
      throw new AppError("Product not found", 404);
    }

    await this.repository.writeAll(filteredProducts);
  }

  private validateProduct(
    product: CreateProductInput | Product
  ): void {
    if (!product.name?.trim()) {
      throw new AppError("Product name is required", 400);
    }

    if (!Number.isFinite(product.price) || product.price <= 0) {
      throw new AppError("Price must be greater than zero", 400);
    }

    if (!Number.isInteger(product.stock) || product.stock < 0) {
      throw new AppError("Stock cannot be negative", 400);
    }

    if (!product.category?.trim()) {
      throw new AppError("Category is required", 400);
    }
  }
}