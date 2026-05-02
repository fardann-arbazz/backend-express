import { Router } from "express";
import { createUser, getUser } from "../controllers/userController";
import { log } from "../middlewares/logger";

const router = Router();

router.get("/users", log, getUser);
router.post("/user", log, createUser);

export default router;
