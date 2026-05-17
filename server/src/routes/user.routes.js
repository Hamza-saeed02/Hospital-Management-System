import express from "express";
import { register, login, getUsers, getMe } from "../controllers/user.controller.js";
import { authenticate, authorize } from "../middleware/auth.middleware.js";

const router = express.Router();

router.post("/register", register);
router.post("/login", login);
router.get("/users", authenticate, authorize("ADMIN"), getUsers);
router.get("/me", authenticate, getMe);

export default router;