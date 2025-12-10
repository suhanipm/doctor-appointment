import React,{useState,useContext}from"react";
import { useNavigate, Link } from "react-router-dom";
import api from "../api/axiosInstance";
import { AuthContext } from "../context/AuthContext";
export default function LoginPage(){
  const [email,setEmail]=useState(""); const [password,setPassword]=useState("");
  const { setAuth } = useContext<any>(AuthContext); const nav = useNavigate();
  const submit=async(e:React.FormEvent)=>{e.preventDefault(); try{ const res=await api.post("/auth/login",{email,password}); const user={id:res.data._id||res.data.id,name:res.data.name,email:res.data.email,role:res.data.role}; setAuth(user,res.data.token); nav("/doctors"); }catch(e:any){alert(e.response?.data?.message||"Login failed")} };
  return (<div style={{maxWidth:420,margin:"40px auto"}}><h2>Login</h2><form onSubmit={submit}><input placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)}/><br/><input placeholder="Password" type="password" value={password} onChange={e=>setPassword(e.target.value)}/><br/><button>Login</button></form><p>Don't have an account? <Link to="/register">Register</Link></p></div>);
}