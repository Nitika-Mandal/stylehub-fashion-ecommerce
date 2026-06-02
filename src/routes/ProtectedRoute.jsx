import React from "react";
import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

// Protects customer pages (Cart, Wishlist, Checkout, Profile, Tracking)
export const CustomerRoute = () => {
  const { user } = useAuth();

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (user.role !== "customer") {
    // If Admin attempts to access customer pages, let's redirect them to their dashboard
    return <Navigate to="/admin/dashboard" replace />;
  }

  return <Outlet />;
};

// Protects admin pages (Dashboard, Products, Orders, Customers, Reports)
export const AdminRoute = () => {
  const { user } = useAuth();

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (user.role !== "admin") {
    // If Customer attempts to access admin, let's redirect to customer profile
    return <Navigate to="/profile" replace />;
  }

  return <Outlet />;
};

// Blocks authenticated users from returning to Login/Register pages
export const GuestRoute = () => {
  const { user } = useAuth();

  if (user) {
    if (user.role === "admin") {
      return <Navigate to="/admin/dashboard" replace />;
    }
    return <Navigate to="/profile" replace />;
  }

  return <Outlet />;
};
