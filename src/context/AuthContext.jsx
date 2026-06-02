import React, { createContext, useContext, useState, useEffect } from "react";

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    try {
      const savedUser = localStorage.getItem("stylehub_user");
      return savedUser && savedUser !== "undefined" ? JSON.parse(savedUser) : null;
    } catch (e) {
      console.error("AuthContext user parsing error:", e);
      return null;
    }
  });

  const [registeredCustomers, setRegisteredCustomers] = useState(() => {
    try {
      const savedCustomers = localStorage.getItem("stylehub_customers");
      if (savedCustomers && savedCustomers !== "undefined") {
        return JSON.parse(savedCustomers);
      }
    } catch (e) {
      console.error("AuthContext customers parsing error:", e);
    }
    // Prepopulate with some mock customers for the admin view
    const initialCustomers = [
      { id: "c1", name: "Aarav Sharma", email: "aarav@gmail.com", phone: "+977 9851012345", joinedDate: "2026-05-15", totalOrders: 3, totalSpent: 33936 },
      { id: "c2", name: "Anjali Gupta", email: "anjali@yahoo.com", phone: "+977 9801054321", joinedDate: "2026-05-20", totalOrders: 1, totalSpent: 9639 },
      { id: "c3", name: "Rohan Shrestha", email: "rohan@outlook.com", phone: "+91 9876543210", joinedDate: "2026-05-25", totalOrders: 2, totalSpent: 23757 }
    ];
    try {
      localStorage.setItem("stylehub_customers", JSON.stringify(initialCustomers));
    } catch (e) {
      console.error(e);
    }
    return initialCustomers;
  });

  const login = (email, password) => {
    // 1. Admin Check
    if (email === "admin@stylehub.com" && password === "admin123") {
      const adminUser = {
        id: "admin",
        name: "StyleHub Admin",
        email: "admin@stylehub.com",
        role: "admin"
      };
      setUser(adminUser);
      localStorage.setItem("stylehub_user", JSON.stringify(adminUser));
      return { success: true, user: adminUser };
    }

    // 2. Customer Check
    const customer = registeredCustomers.find(
      (c) => c.email === email && c.password === password
    );

    if (customer) {
      const { password: _, ...customerUser } = customer; // Omit password
      const loggedInUser = { ...customerUser, role: "customer" };
      setUser(loggedInUser);
      localStorage.setItem("stylehub_user", JSON.stringify(loggedInUser));
      return { success: true, user: loggedInUser };
    }

    return { success: false, message: "Invalid email or password." };
  };

  const register = (name, email, phone, password) => {
    const emailExists = registeredCustomers.some((c) => c.email === email);
    if (emailExists || email === "admin@stylehub.com") {
      return { success: false, message: "Email is already registered." };
    }

    const newCustomer = {
      id: "c_" + Date.now(),
      name,
      email,
      phone,
      password, // Persisted for simulated login validation
      joinedDate: new Date().toISOString().split("T")[0],
      totalOrders: 0,
      totalSpent: 0
    };

    const updatedCustomers = [...registeredCustomers, newCustomer];
    setRegisteredCustomers(updatedCustomers);
    localStorage.setItem("stylehub_customers", JSON.stringify(updatedCustomers));

    // Auto-login after registration
    const loggedInUser = {
      id: newCustomer.id,
      name: newCustomer.name,
      email: newCustomer.email,
      phone: newCustomer.phone,
      joinedDate: newCustomer.joinedDate,
      role: "customer"
    };
    setUser(loggedInUser);
    localStorage.setItem("stylehub_user", JSON.stringify(loggedInUser));

    return { success: true, user: loggedInUser };
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("stylehub_user");
  };

  // Sync users list to admin dashboard
  const updateCustomerStats = (customerId, orderTotal) => {
    const updated = registeredCustomers.map((c) => {
      if (c.id === customerId) {
        return {
          ...c,
          totalOrders: (c.totalOrders || 0) + 1,
          totalSpent: parseFloat(((c.totalSpent || 0) + orderTotal).toFixed(2))
        };
      }
      return c;
    });
    setRegisteredCustomers(updated);
    localStorage.setItem("stylehub_customers", JSON.stringify(updated));
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        registeredCustomers,
        login,
        register,
        logout,
        updateCustomerStats
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
