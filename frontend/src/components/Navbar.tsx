import React,{useContext}from"react";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
export default function Navbar(){
  const { user, logout } = useContext<any>(AuthContext);
  const nav = useNavigate();
  return (
    <nav style={{display:"flex",gap:12,padding:12,borderBottom:"1px solid #ddd"}}>
      <Link to="/doctors">Doctors</Link>
       {user?.role==="PATIENT" && <>
  <Link to="/my-appointments">My Appointments</Link>
   <Link to="/book-appointment">Book Appointment</Link>
 </>}
{user?.role==="DOCTOR"&&<>
         <Link to="/doctor-dashboard">My Schedule</Link>
      <Link to="/create-profile">Create Profile</Link>
    </>}      <div style={{marginLeft:"auto"}}>
        {user ? <>
          <span style={{marginRight:12}}>{user.name} ({user.role})</span>
          <button onClick={()=>{logout();nav("/login")}}>Logout</button>
        </> : <>
          <Link to="/login">Login</Link> | <Link to="/register">Register</Link>
        </>}
      </div>
    </nav>
  );
}