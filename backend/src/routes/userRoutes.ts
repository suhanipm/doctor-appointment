import express from "express";
import authMiddleware from "../middleware/authMiddleware";
import { getMe } from "../controllers/userController";

const router = express.Router();

router.get("/me", authMiddleware, getMe);

export default router;
