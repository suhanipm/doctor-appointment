// src/pages/BookAppointmentPage.tsx
import React, { useEffect, useState, useContext } from "react";
import api from "../api/axiosInstance";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

type DoctorOpt = {
  _id: string;
  user?: { name?: string; email?: string; _id?: string };
  specialization?: string;
  clinicName?: string;
  city?: string;
};

export default function BookAppointmentPage() {
  const { user } = useContext<any>(AuthContext);
  const nav = useNavigate();
  const [doctors, setDoctors] = useState<DoctorOpt[]>([]);
  const [selectedDoctor, setSelectedDoctor] = useState<string>("");
  const [dateTime, setDateTime] = useState<string>("");
  const [reason, setReason] = useState<string>("");
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState<{ type: "ok" | "err"; text: string } | null>(null);

  useEffect(() => {
    api
      .get("/doctors")
      .then((r) => {
        setDoctors(r.data || []);
        if (r.data && r.data.length > 0) {
          setSelectedDoctor(r.data[0]._id);
        }
      })
      .catch(() => {
        setDoctors([]);
      });
  }, []);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setMsg(null);

    if (!user || user.role !== "PATIENT") {
      setMsg({ type: "err", text: "You must be logged in as a patient to book." });
      return;
    }
    if (!selectedDoctor) {
      setMsg({ type: "err", text: "Please choose a doctor." });
      return;
    }
    if (!dateTime) {
      setMsg({ type: "err", text: "Please choose date and time." });
      return;
    }

    setLoading(true);
    try {
      await api.post("/appointments", {
        doctorProfileId: selectedDoctor,
        appointmentDateTime: new Date(dateTime).toISOString(),
        reason,
      });
      setLoading(false);
      setMsg({ type: "ok", text: "Appointment booked successfully." });
      // redirect to my appointments after short delay
      setTimeout(() => nav("/my-appointments"), 900);
    } catch (err: any) {
      setLoading(false);
      setMsg({ type: "err", text: err?.response?.data?.message || "Booking failed" });
    }
  };

  return (
    <div className="container">
      <h2>Book Appointment</h2>
      <div className="header-accent" />
      <div className="card" style={{ maxWidth: 720 }}>
        {msg && (
          <div style={{ marginBottom: 12, color: msg.type === "ok" ? "green" : "crimson" }}>
            {msg.text}
          </div>
        )}

        <form onSubmit={submit}>
          <label>Choose Doctor</label>
          <select value={selectedDoctor} onChange={(e) => setSelectedDoctor(e.target.value)}>
            <option value="">-- choose doctor --</option>
            {doctors.map((d) => (
              <option key={d._id} value={d._id}>
                {d.user?.name || d.clinicName || d._id} — {d.specialization || d.city || ""}
              </option>
            ))}
          </select>

          <label style={{ marginTop: 8 }}>Date & Time</label>
          <input
            type="datetime-local"
            value={dateTime}
            onChange={(e) => setDateTime(e.target.value)}
          />

          <label>Reason (optional)</label>
          <textarea value={reason} onChange={(e) => setReason(e.target.value)} rows={3} />

          <div style={{ marginTop: 12, display: "flex", gap: 8 }}>
            <button className="btn" type="submit" disabled={loading}>
              {loading ? "Booking…" : "Book Appointment"}
            </button>
            <button
              type="button"
              className="btn ghost"
              onClick={() => {
                setSelectedDoctor(doctors[0]?._id || "");
                setDateTime("");
                setReason("");
                setMsg(null);
              }}
            >
              Reset
            </button>
          </div>
        </form>

        <div style={{ marginTop: 12 }} className="muted">
          If the doctor list is empty, ensure doctors have profiles (doctors must create profiles).
        </div>
      </div>
    </div>
  );
}
