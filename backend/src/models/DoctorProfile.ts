import mongoose, { Schema, Document } from "mongoose";

export interface IDoctorProfile extends Document {
  user: mongoose.Types.ObjectId;      // reference to User
  specialization: string;
  experienceYears: number;
  consultationFee: number;
  clinicName: string;
  city: string;
  about?: string;
}

const doctorProfileSchema = new Schema<IDoctorProfile>(
  {
    user: { type: Schema.Types.ObjectId, ref: "User", required: true, unique: true },
    specialization: { type: String, required: true },
    experienceYears: { type: Number, required: true },
    consultationFee: { type: Number, required: true },
    clinicName: { type: String, required: true },
    city: { type: String, required: true },
    about: { type: String },
  },
  { timestamps: true }
);

const DoctorProfile = mongoose.model<IDoctorProfile>("DoctorProfile", doctorProfileSchema);
export default DoctorProfile;
