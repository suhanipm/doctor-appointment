import React,{useContext}from"react";
import { Navigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
export default function ProtectedRoute({children,role}:{children:JSX.Element,role?:string}){
  const { user } = useContext<any>(AuthContext);
  if(!user) return <Navigate to="/login" replace />;
  if(role && user.role !== role) return <div style={{padding:20}}>Access denied</div>;
  return children;
}