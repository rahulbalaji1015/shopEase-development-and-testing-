import { Request, Response } from "express";

import { ProductService } from "../services/ProductService";

export class ProductController {
  constructor(private productService: ProductService) {}

  getAllProducts = async (req: Request, res: Response) => {
    const products = await this.productService.getAllProducts();

    res.status(200).json({
      success: true,
      data: products
    });
  };

  getProductById = async (req: Request, res: Response) => {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({
        success: false,
        message: "Invalid product ID"
      });
    }

    const product = await this.productService.getProductById(id);

    res.status(200).json({
      success: true,
      data: product
    });
  };

  createProduct = async (req: Request, res: Response) => {
    const product = await this.productService.createProduct(req.body);

    res.status(201).json({
      success: true,
      message: "Product created successfully",
      data: product
    });
  };

  updateProduct = async (req: Request, res: Response) => {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({
        success: false,
        message: "Invalid product ID"
      });
    }

    const product = await this.productService.updateProduct(
      id,
      req.body
    );

    res.status(200).json({
      success: true,
      message: "Product updated successfully",
      data: product
    });
  };

  deleteProduct = async (req: Request, res: Response) => {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({
        success: false,
        message: "Invalid product ID"
      });
    }

    await this.productService.deleteProduct(id);

    res.status(200).json({
      success: true,
      message: "Product deleted successfully"
    });
  };
}