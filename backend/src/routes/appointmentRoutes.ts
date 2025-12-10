import express from "express";
import authMiddleware from "../middleware/authMiddleware";
import {
  bookAppointment,
  getMyAppointments,
  getDoctorAppointments,
  cancelAppointment,
} from "../controllers/appointmentController";

const router = express.Router();

// patient books appointment
router.post("/", authMiddleware, bookAppointment);

// patient: my appointments
router.get("/my", authMiddleware, getMyAppointments);

// doctor: appointments for me
router.get("/doctor", authMiddleware, getDoctorAppointments);

// patient: cancel
router.patch("/:id/cancel", authMiddleware, cancelAppointment);

export default router;
