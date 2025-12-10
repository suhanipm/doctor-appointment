import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import DoctorListPage from "./pages/DoctorListPage";
import DoctorDetailPage from "./pages/DoctorDetailPage";
import MyAppointmentsPage from "./pages/MyAppointmentsPage";
import ProtectedRoute from "./components/ProtectedRoute";
import DoctorDashboardPage from "./pages/DoctorDashboardPage";
import CreateProfilePage from "./pages/CreateProfilePage";
import BookAppointmentPage from "./pages/BookAppointmentPage";

export default function App(){
  return (
    <>
      <Navbar/>
      <Routes>
        <Route path="/" element={<Navigate to="/doctors" replace />} />
        <Route path="/login" element={<LoginPage/>} />
        <Route path="/register" element={<RegisterPage/>} />
        <Route path="/doctors" element={<DoctorListPage/>} />
        <Route path="/doctors/:id" element={<DoctorDetailPage/>} />
        <Route path="/my-appointments" element={<ProtectedRoute><MyAppointmentsPage/></ProtectedRoute>} />
        <Route path="/doctor-dashboard" element={<ProtectedRoute role="DOCTOR"><DoctorDashboardPage/></ProtectedRoute>} />
        <Route path="/create-profile" element={<ProtectedRoute role="DOCTOR"><CreateProfilePage/></ProtectedRoute>} />
        <Route path="/book-appointment" element={<ProtectedRoute><BookAppointmentPage/></ProtectedRoute>} />

      </Routes>
    </>
  );
}