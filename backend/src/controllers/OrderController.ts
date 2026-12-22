import { Request, Response } from "express";

import { OrderService } from "../services/OrderService";

export class OrderController {
  constructor(private orderService: OrderService) {}

  getAllOrders = async (req: Request, res: Response) => {
    const orders = await this.orderService.getAllOrders();

    res.status(200).json({
      success: true,
      data: orders
    });
  };

  getOrderById = async (req: Request, res: Response) => {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({
        success: false,
        message: "Invalid order ID"
      });
    }

    const order = await this.orderService.getOrderById(id);

    res.status(200).json({
      success: true,
      data: order
    });
  };

  createOrder = async (req: Request, res: Response) => {
    const order = await this.orderService.createOrder(req.body);

    res.status(201).json({
      success: true,
      message: "Order placed successfully",
      data: order
    });
  };
}