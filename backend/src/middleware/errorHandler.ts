import {
  Request,
  Response,
  NextFunction
} from "express";

import { AppError } from "../errors/AppError";

export function errorHandler(
  error: unknown,
  req: Request,
  res: Response,
  next: NextFunction
) {
  console.error(error);

  if (res.headersSent) {
    return next(error);
  }

  if (error instanceof AppError) {
    return res.status(error.statusCode).json({
      success: false,
      message: error.message
    });
  }

  res.status(500).json({
    success: false,
    message: "Internal server error"
  });
}