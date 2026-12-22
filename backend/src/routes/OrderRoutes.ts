import { Router } from "express";

import { OrderController } from "../controllers/OrderController";

type OrderHandlers = Pick<
  OrderController,
  "getAllOrders" | "getOrderById" | "createOrder"
>;

export function createOrderRoutes(
  controller: OrderHandlers
): Router {
  const router = Router();

  router.get("/", controller.getAllOrders);
  router.get("/:id", controller.getOrderById);
  router.post("/", controller.createOrder);

  return router;
}