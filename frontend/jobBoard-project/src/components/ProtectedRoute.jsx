import React from "react";
import { Navigate } from "react-router-dom";

export default function ProtectedRoute({ children }) {
  const token = localStorage.getItem("token"); // check login token

  if (!token) {
    // redirect to login if not authenticated
    return <Navigate to="/login" replace />;
  }

  return children; // render child route if authenticated
}
