import React from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import JobDetail from "./pages/JobDetail";
import Dashboard from "./pages/Dashboard";
import ProtectedRoute from "./components/ProtectedRoute";

export default function App() {
  return (
    <>
    <Navbar/>
    <Routes>
      <Route path = "/" element={<Home/>}/>
      <Route path = "/login" element={<Login/>}/>
      <Route path = "/register" element={<Register/>}/>
      <Route path = "/job/:id" element={<JobDetail/>}/>
      <Route
      path = "/dashboard"
      element={
      <ProtectedRoute>
        <Dashboard/>
      </ProtectedRoute>
        } 
      />
    </Routes>
    </>
  );
}