import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
dotenv.config();
import cors from "cors";

import { Request, Response, NextFunction } from "express";

const app = express();

app.use(express.json());
app.use(cors());

type ErrorType = {
  status: number;
  message: string;
};

app.get("/", (req: Request, res: Response) => {
  res.status(200).json({ message: "Hello World" });
});

//Page not found error handler
app.use((_req: Request, res: Response, next: NextFunction) => {
  res.status(404).json({ message: "Page Not Found" });
});

// Express error handler
app.use((err: ErrorType, req: Request, res: Response, next: NextFunction) => {
  const status = err.status || 400;
  const message = err.message || "Something went wrong";
  res.status(status).json({ message: message });
});

app.listen(process.env.PORT, () => {
  console.log(`SERVING PORT ${process.env.PORT}`);
});
