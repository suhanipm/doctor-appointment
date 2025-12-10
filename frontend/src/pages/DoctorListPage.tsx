import React,{useEffect,useState}from"react";
import api from "../api/axiosInstance";
import { Link } from "react-router-dom";
export default function DoctorListPage(){ const [list,setList]=useState([]); useEffect(()=>{ api.get("/doctors").then(r=>setList(r.data)).catch(()=>{}); },[]); return(<div style={{padding:20}}><h2>Doctors</h2>{list.map((d:any)=>(<div key={d._id} style={{border:"1px solid #ddd",padding:10,marginBottom:8}}><h3>{d.user?.name}</h3><div>{d.specialization} • {d.city}</div><Link to={`/doctors/${d._id}`}>View</Link></div>))}</div>);}