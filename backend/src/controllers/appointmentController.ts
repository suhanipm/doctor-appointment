import { Response } from "express";
import Appointment from "../models/Appointment";
import DoctorProfile from "../models/DoctorProfile";
import { AuthRequest } from "../middleware/authMiddleware";

// Patient books an appointment
export const bookAppointment = async (req: AuthRequest, res: Response) => {
  try {
    if (!req.user) return res.status(401).json({ message: "Not authorized" });
    if (req.user.role !== "PATIENT") {
      return res.status(403).json({ message: "Only patients can book appointments" });
    }

    const { doctorProfileId, appointmentDateTime, reason } = req.body;

    if (!doctorProfileId || !appointmentDateTime) {
      return res.status(400).json({ message: "doctorProfileId and appointmentDateTime are required" });
    }

    const doctorProfile = await DoctorProfile.findById(doctorProfileId);
    if (!doctorProfile) return res.status(404).json({ message: "Doctor not found" });

   const appointment = await Appointment.create({
  patient: req.user._id,
  doctor: doctorProfile._id,
  appointmentDateTime: new Date(appointmentDateTime),
  reason,
});

   const populated = await Appointment.findById(appointment._id)
  .populate("patient", "name email")
  .populate({
    path: "doctor",
    populate: { path: "user", select: "name email" },
  });

res.status(201).json(populated);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Could not book appointment" });
  }
};

// Patient: my appointments
export const getMyAppointments = async (req: AuthRequest, res: Response) => {
  try {
    if (!req.user) return res.status(401).json({ message: "Not authorized" });

    const apps = await Appointment.find({ patient: req.user._id })
      .sort({ appointmentDateTime: 1 })
      .populate({ path: "doctor", populate: { path: "user", select: "name email" } });

    res.json(apps);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to fetch appointments" });
  }
};

// Doctor: appointments for me
export const getDoctorAppointments = async (req: AuthRequest, res: Response) => {
  try {
    if (!req.user) return res.status(401).json({ message: "Not authorized" });
    if (req.user.role !== "DOCTOR") {
      return res.status(403).json({ message: "Only doctors can view their appointments" });
    }

    const doctorProfile = await DoctorProfile.findOne({ user: req.user._id });
    if (!doctorProfile) return res.status(404).json({ message: "Doctor profile not found" });

    const apps = await Appointment.find({ doctor: doctorProfile._id })
      .sort({ appointmentDateTime: 1 })
      .populate("patient", "name email");

    res.json(apps);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to fetch doctor appointments" });
  }
};

// Cancel appointment (patient)
export const cancelAppointment = async (req: AuthRequest, res: Response) => {
  try {
    if (!req.user) return res.status(401).json({ message: "Not authorized" });

    const { id } = req.params;
    const appointment = await Appointment.findById(id);

    if (!appointment) return res.status(404).json({ message: "Appointment not found" });

    // Only the patient who booked it can cancel
    if (appointment.patient.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "You cannot cancel this appointment" });
    }

    appointment.status = "CANCELLED";
    await appointment.save();

    res.json({ message: "Appointment cancelled", appointment });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to cancel appointment" });
  }
};
