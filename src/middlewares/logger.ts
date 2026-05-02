import { NextFunction, Request, Response } from "express";

export const log = (req: Request, res: Response, next: NextFunction) => {
  console.log(
    `[${new Date().toDateString()}] ada request masuk: ${req.method} ${req.url}`,
  );

  next();
};
