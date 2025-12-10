import React,{createContext,useState}from"react";
export const AuthContext=createContext({user:null,token:null,setAuth:()=>{},logout:()=>{}});
export const AuthProvider=({children}:{children:React.ReactNode})=>{
  const[user,setUser]=useState(()=>JSON.parse(localStorage.getItem("user")||"null"));
  const[token,setToken]=useState(()=>localStorage.getItem("token"));
  const setAuth=(u:any,t:string|null)=>{setUser(u);setToken(t);if(!u){localStorage.removeItem("user");localStorage.removeItem("token");}else{localStorage.setItem("user",JSON.stringify(u));localStorage.setItem("token",t||"");}};
  const logout=()=>{setAuth(null,null)};
  return <AuthContext.Provider value={{user,token,setAuth,logout}}>{children}</AuthContext.Provider>;
};