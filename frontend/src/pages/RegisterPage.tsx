import React,{useState,useContext}from"react";
import { useNavigate, Link } from "react-router-dom";
import api from "../api/axiosInstance";
import { AuthContext } from "../context/AuthContext";
export default function RegisterPage(){
  const [name,setName]=useState(""); const [email,setEmail]=useState(""); const [password,setPassword]=useState(""); const [role,setRole]=useState("PATIENT");
  const { setAuth } = useContext<any>(AuthContext); const nav = useNavigate();
  const submit=async(e:React.FormEvent)=>{e.preventDefault(); try{ const res=await api.post("/auth/register",{name,email,password,role}); const user={id:res.data._id||res.data.id,name:res.data.name,email:res.data.email,role:res.data.role}; setAuth(user,res.data.token); nav("/doctors"); }catch(e:any){alert(e.response?.data?.message||"Register failed")} };
  return (<div style={{maxWidth:420,margin:"40px auto"}}><h2>Register</h2><form onSubmit={submit}><input placeholder="Name" value={name} onChange={e=>setName(e.target.value)}/><br/><input placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)}/><br/><input placeholder="Password" type="password" value={password} onChange={e=>setPassword(e.target.value)}/><br/><select value={role} onChange={e=>setRole(e.target.value)}><option value="PATIENT">PATIENT</option><option value="DOCTOR">DOCTOR</option></select><br/><button>Register</button></form><p>Already have account? <Link to="/login">Login</Link></p></div>);
}