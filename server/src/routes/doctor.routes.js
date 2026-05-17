import express from "express";
import { createDoctor, getDoctors, getDoctorById, deleteDoctor } from "../controllers/doctor.controller.js";
import { authenticate, authorize } from "../middleware/auth.middleware.js";

const router = express.Router();

router.post("/", authenticate, authorize("ADMIN"), createDoctor);
router.get("/", authenticate, getDoctors);
router.get("/:id", authenticate, getDoctorById);
router.delete("/:id", authenticate, authorize("ADMIN"), deleteDoctor);

export default router;