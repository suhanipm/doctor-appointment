import React,{useEffect,useState,useContext}from"react";
import { useParams } from "react-router-dom";
import api from "../api/axiosInstance";
import { AuthContext } from "../context/AuthContext";
export default function DoctorDetailPage(){
  const { id } = useParams(); const [d,setD]=useState<any>(null); const [dt,setDT]=useState(""); const { user } = useContext<any>(AuthContext);
  useEffect(()=>{ if(id) api.get(`/doctors/${id}`).then(r=>setD(r.data)).catch(()=>{}); },[id]);
  if(!d) return <div>Loading...</div>;
  const book=async()=>{ try{ await api.post("/appointments",{doctorProfileId:d._id,appointmentDateTime:new Date(dt).toISOString()}); alert("Booked"); }catch(e:any){alert(e.response?.data?.message||"Booking failed")} };
  return (<div style={{padding:20}}><h2>{d.user?.name}</h2><div>{d.specialization} • {d.city}</div>{user?.role==="PATIENT" && (<div><input type="datetime-local" value={dt} onChange={e=>setDT(e.target.value)}/><button onClick={book}>Book</button></div>)}</div>);
}