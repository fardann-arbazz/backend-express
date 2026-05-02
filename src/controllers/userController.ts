import { Request, Response } from "express";

export const getUser = (req: Request, res: Response) => {
  const users = [
    {
      id: 1,
      name: "Abas",
    },
    {
      id: 2,
      name: "Fardan",
    },
  ];

  res.status(200).json({
    success: true,
    messsage: "Get data users success!",
    data: users,
  });
};

export const createUser = (req: Request, res: Response) => {
  const { name } = req.body;

  res.status(201).json({
    success: true,
    message: `User ${name} berhasil dibuat`,
  });
};
