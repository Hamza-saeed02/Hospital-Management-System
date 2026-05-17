import express from "express";
import { createPatient, getPatients, getPatientById, deletePatient } from "../controllers/patient.controller.js";
import { authenticate, authorize } from "../middleware/auth.middleware.js";

const router = express.Router();

router.post("/", createPatient);
router.get("/", authenticate, authorize("ADMIN"), getPatients);
router.get("/:id", authenticate, getPatientById);
router.delete("/:id", authenticate, authorize("ADMIN"), deletePatient);

export default router;