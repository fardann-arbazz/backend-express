import express, { Request, Response } from "express";
import { log } from "./middlewares/logger";
import userRoute from "./routes/userRoutes";

const app = express();
const port = 3000;

app.use(log);
app.use(express.json());

app.use("/api", userRoute);

app.get("/", log, (req: Request, res: Response) => {
  res.status(200).json({ message: "Hello World" });
});

app.listen(port, () => {
  console.log(`Server berjalan di http://localhost:${port}`);
});
