import mongoose, { Schema, Document } from "mongoose";

export type AppointmentStatus = "BOOKED" | "CANCELLED" | "COMPLETED";

export interface IAppointment extends Document {
  patient: mongoose.Types.ObjectId;
  doctor: mongoose.Types.ObjectId;
  appointmentDateTime: Date;
  reason?: string;
  status: AppointmentStatus;
}

const appointmentSchema = new Schema<IAppointment>(
  {
    patient: { type: Schema.Types.ObjectId, ref: "User", required: true },
    doctor: { type: Schema.Types.ObjectId, ref: "DoctorProfile", required: true },
    appointmentDateTime: { type: Date, required: true },
    reason: { type: String },
    status: {
      type: String,
      enum: ["BOOKED", "CANCELLED", "COMPLETED"],
      default: "BOOKED",
    },
  },
  { timestamps: true }
);

const Appointment = mongoose.model<IAppointment>("Appointment", appointmentSchema);
export default Appointment;
