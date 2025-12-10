// src/pages/DoctorDashboardPage.tsx (replace file)
import React, { useEffect, useState } from "react";
import api from "../api/axiosInstance";

export default function DoctorDashboardPage() {
  const [list, setList] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState<string | null>(null);

  useEffect(() => {
    setLoading(true);
    setErr(null);
    api.get("/appointments/doctor")
      .then((r) => {
        setList(r.data || []);
        setLoading(false);
      })
      .catch((e) => {
        setErr(e.response?.data?.message || String(e));
        setLoading(false);
      });
  }, []);

  if (loading) return <div style={{padding:20}}>Loading...</div>;
  if (err) return <div style={{padding:20}}>Error: {err}</div>;

  return (
    <div style={{padding:20}}>
      <h2>Doctor Schedule</h2>
      <div style={{height:12}}></div>
      {list.length === 0 ? (
        <div className="empty card">No appointments yet — try booking one via Postman or patient UI.</div>
      ) : (
        list.map(a => (
          <div key={a._id} className="appt card" style={{display:"flex", justifyContent:"space-between"}}>
            <div>
              <div style={{fontWeight:700}}>{a.patient?.name || "—"}</div>
              <div className="muted">{new Date(a.appointmentDateTime).toLocaleString()}</div>
              <div className="muted">{a.reason}</div>
            </div>
            <div style={{textAlign:"right"}}>{a.status}</div>
          </div>
        ))
      )}

      <div style={{marginTop:20}}>
        <h3>Raw response (debug)</h3>
        <pre style={{whiteSpace:"pre-wrap",maxHeight:200,overflow:"auto",background:"#fff",padding:12,borderRadius:8,border:"1px solid #eee"}}>
          {JSON.stringify(list,null,2)}
        </pre>
      </div>
    </div>
  );
}
