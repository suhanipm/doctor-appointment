// src/pages/CreateProfilePage.tsx
import React, { useEffect, useState } from "react";
import api from "../api/axiosInstance";

export default function CreateProfilePage() {
  const [form, setForm] = useState({
    specialization: "",
    experienceYears: 1,
    consultationFee: 0,
    clinicName: "",
    city: "",
    about: "",
  });
  const [loading, setLoading] = useState(false);
  const [saved, setSaved] = useState(false);
  const [err, setErr] = useState<string | null>(null);

  useEffect(() => {
    // Try to load existing profile (optional)
    api.get("/doctors")
      .then((r) => {
        // attempt to find profile for current user (backend returns list)
        const meProfile = r.data?.find((p: any) => p.user && p.user._id && p.user._id === (localStorage.getItem("user") ? JSON.parse(localStorage.getItem("user")!).id : null));
        if (meProfile) {
          setForm({
            specialization: meProfile.specialization || "",
            experienceYears: meProfile.experienceYears || 1,
            consultationFee: meProfile.consultationFee || 0,
            clinicName: meProfile.clinicName || "",
            city: meProfile.city || "",
            about: meProfile.about || "",
          });
        }
      })
      .catch(() => {});
  }, []);

  const change = (k: string, v: any) => setForm((s) => ({ ...s, [k]: v }));

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErr(null);
    setLoading(true);
    try {
      const res = await api.post("/doctors/me/profile", form);
      setSaved(true);
      setLoading(false);
      // optionally refresh page or redirect
    } catch (e: any) {
      setErr(e.response?.data?.message || "Could not save profile");
      setLoading(false);
    }
  };

  return (
    <div className="container">
      <h2>Create / Update Profile</h2>
      <div className="card" style={{ maxWidth: 820 }}>
        {err && <div style={{ color: "crimson", marginBottom: 8 }}>{err}</div>}
        {saved && <div style={{ color: "green", marginBottom: 8 }}>Profile saved successfully.</div>}
        <form onSubmit={submit}>
          <label>Specialization</label>
          <input value={form.specialization} onChange={(e) => change("specialization", e.target.value)} placeholder="e.g. Cardiology" />

          <div className="row">
            <div className="col">
              <label>Experience (years)</label>
              <input type="number" value={form.experienceYears} onChange={(e) => change("experienceYears", Number(e.target.value))} min={0} />
            </div>
            <div className="col">
              <label>Consultation Fee (₹)</label>
              <input type="number" value={form.consultationFee} onChange={(e) => change("consultationFee", Number(e.target.value))} min={0} />
            </div>
          </div>

          <label>Clinic Name</label>
          <input value={form.clinicName} onChange={(e) => change("clinicName", e.target.value)} placeholder="Clinic / Hospital name" />

          <label>City</label>
          <input value={form.city} onChange={(e) => change("city", e.target.value)} placeholder="City" />

          <label>About (short bio)</label>
          <textarea value={form.about} onChange={(e) => change("about", e.target.value)} rows={4} />

          <div style={{ marginTop: 12 }}>
            <button type="submit" className="btn" disabled={loading}>
              {loading ? "Saving…" : "Save Profile"}
            </button>
            <button type="button" className="btn ghost" style={{ marginLeft: 8 }} onClick={() => setForm({
              specialization: "",
              experienceYears: 1,
              consultationFee: 0,
              clinicName: "",
              city: "",
              about: "",
            })}>
              Reset
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
