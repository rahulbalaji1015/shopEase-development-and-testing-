import express from "express";
import cors from "cors";
import path from "path";

import { PORT, DATA_DIR } from "./config/env";

import { Product } from "./interfaces/Product";
import { Order } from "./interfaces/Order";

import { JsonFileRepository } from "./repositories/JsonFileRepository";

import { ProductService } from "./services/ProductService";
import { OrderService } from "./services/OrderService";

import { ProductController } from "./controllers/ProductController";
import { OrderController } from "./controllers/OrderController";

import { createProductRoutes } from "./routes/ProductRoutes";
import { createOrderRoutes } from "./routes/OrderRoutes";

import { errorHandler } from "./middleware/errorHandler";

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// File paths
const productsPath = path.resolve(
  process.cwd(),
  DATA_DIR,
  "products.json"
);

const ordersPath = path.resolve(
  process.cwd(),
  DATA_DIR,
  "orders.json"
);

// Initialize repositories and services
const productRepository =
  new JsonFileRepository<Product>(productsPath);

const productService =
  new ProductService(productsPath);

const orderService =
  new OrderService(productRepository, ordersPath);

// Initialize controllers
const productController =
  new ProductController(productService);

const orderController =
  new OrderController(orderService);

// Health check
app.get("/api/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "ShopEase backend is running"
  });
});

// API routes
app.use(
  "/api/products",
  createProductRoutes({
    getAllProducts: productController.getAllProducts,
    getProductById: productController.getProductById,
    createProduct: productController.createProduct,
    updateProduct: productController.updateProduct,
    deleteProduct: productController.deleteProduct
  })
);

app.use(
  "/api/orders",
  createOrderRoutes({
    getAllOrders: orderController.getAllOrders,
    getOrderById: orderController.getOrderById,
    createOrder: orderController.createOrder
  })
);

// Unknown route
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "API endpoint not found"
  });
});

// Central error handler (must be last)
app.use(errorHandler);

// Start server
app.listen(PORT, () => {
  console.log(`ShopEase backend running on port ${PORT}`);
  console.log(`Products API: http://localhost:${PORT}/api/products`);
});