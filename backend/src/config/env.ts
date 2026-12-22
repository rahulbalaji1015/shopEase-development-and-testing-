import dotenv from "dotenv";

dotenv.config();

export const PORT = Number(process.env.PORT) || 5000;

export const NODE_ENV =
  process.env.NODE_ENV || "development";

export const DATA_DIR =
  process.env.DATA_DIR || "data";