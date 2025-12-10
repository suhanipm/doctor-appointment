import { Response, Request } from "express";
import DoctorProfile from "../models/DoctorProfile";
import { AuthRequest } from "../middleware/authMiddleware";

// create or update profile (doctor only)
export const upsertMyDoctorProfile = async (req: AuthRequest, res: Response) => {
  try {
    if (!req.user) return res.status(401).json({ message: "Not authorized" });
    if (req.user.role !== "DOCTOR") {
      return res.status(403).json({ message: "Only doctors can edit profile" });
    }

    const { specialization, experienceYears, consultationFee, clinicName, city, about } = req.body;

    if (!specialization || !experienceYears || !consultationFee || !clinicName || !city) {
      return res.status(400).json({ message: "All required fields must be filled" });
    }

    const profile = await DoctorProfile.findOneAndUpdate(
      { user: req.user._id },
      { specialization, experienceYears, consultationFee, clinicName, city, about },
      { new: true, upsert: true }
    ).populate("user", "name email");

    res.json(profile);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Could not save doctor profile" });
  }
};

// get all doctors with optional filters
export const getDoctors = async (req: Request, res: Response) => {
  try {
    const { city, specialization, name } = req.query;

    const filter: any = {};
    if (city) filter.city = city;
    if (specialization) filter.specialization = specialization;

    // base query
    let query = DoctorProfile.find(filter).populate("user", "name email");

    // search by doctor name
    if (name) {
      // filter after population by regex match on name
      const profiles = await query;
      const lower = String(name).toLowerCase();
      const filtered = profiles.filter((p: any) =>
        p.user.name.toLowerCase().includes(lower)
      );
      return res.json(filtered);
    }

    const doctors = await query;
    res.json(doctors);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to fetch doctors" });
  }
};

// get single doctor by id
export const getDoctorById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const doc = await DoctorProfile.findById(id).populate("user", "name email");
    if (!doc) return res.status(404).json({ message: "Doctor not found" });
    res.json(doc);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to fetch doctor" });
  }
};
