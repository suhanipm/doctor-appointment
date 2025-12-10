// src/pages/MyAppointmentsPage.tsx
import React, { useEffect, useState } from "react";
import api from "../api/axiosInstance";

export default function MyAppointmentsPage() {
  const [list, setList] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState<string | null>(null);

  useEffect(() => {
    setLoading(true);
    setErr(null);
    api
      .get("/appointments/my")
      .then((r) => {
        setList(r.data || []);
        setLoading(false);
      })
      .catch((e) => {
        console.error("Appointments load error:", e);
        setErr(e.response?.data?.message || "Failed to load appointments");
        setLoading(false);
      });
  }, []);

  if (loading) return <div className="container"><div className="card">Loading appointments…</div></div>;
  if (err) return <div className="container"><div className="card">Error: {err}</div></div>;

  return (
    <div className="container">
      <h2>My Appointments</h2>
      <div className="header-accent" />
      {list.length === 0 ? (
        <div className="empty card">You have no appointments yet. Browse <a href="/doctors">doctors</a> to book one.</div>
      ) : (
        list.map((a: any) => (
          <div key={a._id} className="appt card" style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div>
              <div style={{ fontWeight: 700 }}>{a.doctor?.user?.name || "—"}</div>
              <div className="muted">{a.doctor?.specialization || ""} • {a.doctor?.clinicName || ""}</div>
              <div style={{ marginTop: 6 }}>{new Date(a.appointmentDateTime).toLocaleString()}</div>
              {a.reason && <div className="muted" style={{ marginTop: 6 }}>Reason: {a.reason}</div>}
            </div>
            <div style={{ textAlign: "right" }}>
              <div style={{ fontWeight: 700 }}>{a.status}</div>
            </div>
          </div>
        ))
      )}
      <div className="footer-note">Appointments shown are fetched from the backend endpoint <code>/api/appointments/my</code>.</div>
    </div>
  );
}
