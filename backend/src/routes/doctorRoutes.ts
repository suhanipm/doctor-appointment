import express from "express";
import authMiddleware from "../middleware/authMiddleware";
import {
  upsertMyDoctorProfile,
  getDoctors,
  getDoctorById,
} from "../controllers/doctorController";

const router = express.Router();

// doctor creates/updates own profile
router.post("/me/profile", authMiddleware, upsertMyDoctorProfile);

// public: list doctors
router.get("/", getDoctors);

// public: doctor detail by profile id
router.get("/:id", getDoctorById);

export default router;
