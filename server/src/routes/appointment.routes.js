import express from "express";
import {
  createAppointment,
  getMyAppointments,
  getDoctorAppointments,
  getAllAppointments,
  updateAppointmentStatus,
  deleteAppointment
} from "../controllers/appointment.controller.js";
import { authenticate, authorize } from "../middleware/auth.middleware.js";

const router = express.Router();

router.post("/", authenticate, authorize("PATIENT"), createAppointment);
router.get("/me", authenticate, authorize("PATIENT"), getMyAppointments);
router.get("/doctor", authenticate, authorize("DOCTOR"), getDoctorAppointments);
router.get("/", authenticate, authorize("ADMIN"), getAllAppointments);
router.patch("/:id", authenticate, updateAppointmentStatus);
router.delete("/:id", authenticate, authorize("ADMIN"), deleteAppointment);

export default router;