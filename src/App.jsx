import React from "react";
import { BrowserRouter as Router, Routes, Route, Outlet, Navigate } from "react-router-dom";

// 1. Context Providers
import { AuthProvider } from "./context/AuthContext";
import { ToastProvider } from "./context/ToastContext";
import { CartProvider } from "./context/CartContext";
import { WishlistProvider } from "./context/WishlistContext";
import { OrderProvider } from "./context/OrderContext";

// 2. Protected Safeguards
import { CustomerRoute, AdminRoute, GuestRoute } from "./routes/ProtectedRoute";

// 3. UI Shell Components
import { Navbar } from "./components/Navbar";
import { Footer } from "./components/Footer";
import { AdminSidebar } from "./components/AdminSidebar";

// 4. Customer Page Components
import { Home } from "./pages/customer/Home";
import { Shop } from "./pages/customer/Shop";
import { ProductDetails } from "./pages/customer/ProductDetails";
import { Contact } from "./pages/customer/Contact";
import { Cart } from "./pages/customer/Cart";
import { Wishlist } from "./pages/customer/Wishlist";
import { Checkout } from "./pages/customer/Checkout";
import { OrderSuccess } from "./pages/customer/OrderSuccess";
import { OrderTracking } from "./pages/customer/OrderTracking";
import { Profile } from "./pages/customer/Profile";
import { Login } from "./pages/customer/Login";
import { Register } from "./pages/customer/Register";

// 5. Admin Page Components
import { AdminDashboard } from "./pages/admin/AdminDashboard";
import { ProductManagement } from "./pages/admin/ProductManagement";
import { OrderManagement } from "./pages/admin/OrderManagement";
import { CustomerManagement } from "./pages/admin/CustomerManagement";
import { Reports } from "./pages/admin/Reports";

// Customer Layout (Header, Footer, full width)
const CustomerLayout = () => {
  return (
    <div style={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}>
      <Navbar />
      <main style={{ flexGrow: 1, position: "relative" }}>
        <Outlet />
      </main>
      <Footer />
    </div>
  );
};

// Admin Layout (Sidebar + Top bar + Pushed content area)
const AdminLayout = () => {
  return (
    <div style={{ display: "flex", minHeight: "100vh", backgroundColor: "var(--bg-secondary)" }}>
      <AdminSidebar />
      <div style={{
        marginLeft: "260px", // space for fixed Sidebar
        flexGrow: 1,
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column"
      }}>
        {/* Top Header details bar */}
        <header style={{
          height: "80px",
          backgroundColor: "var(--card-bg)",
          borderBottom: "1px solid var(--border-color)",
          padding: "0 40px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between"
        }}>
          <h2 style={{ fontSize: "20px", fontWeight: 800 }}>Store Administration Panel</h2>
          <span style={{ fontSize: "12px", color: "var(--text-muted)", fontWeight: 600 }}>
            Session Environment: Client-Side Persisted Database
          </span>
        </header>

        {/* Inner Content output */}
        <main style={{ flexGrow: 1, padding: "40px", position: "relative", width: "100%", maxWidth: "100%", boxSizing: "border-box" }}>
          <Outlet />
        </main>
      </div>
      
      <style>{`
        @media (max-width: 1024px) {
          aside { width: 70px !important; }
          aside p, aside span:not([style*="backgroundColor"]) { display: none !important; }
          div[style*="marginLeft: 260px"] { margin-left: 70px !important; }
        }
      `}</style>
    </div>
  );
};

function App() {
  return (
    <Router>
      <ToastProvider>
        <AuthProvider>
          <CartProvider>
            <WishlistProvider>
              <OrderProvider>
                <Routes>
                  {/* Customer / Public Routes */}
                  <Route element={<CustomerLayout />}>
                    <Route path="/" element={<Home />} />
                    <Route path="/shop" element={<Shop />} />
                    <Route path="/product/:id" element={<ProductDetails />} />
                    <Route path="/contact" element={<Contact />} />

                    {/* Guest Only Safeguarded Routes (Login, Register) */}
                    <Route element={<GuestRoute />}>
                      <Route path="/login" element={<Login />} />
                      <Route path="/register" element={<Register />} />
                    </Route>

                    {/* Customer Protected Routes */}
                    <Route element={<CustomerRoute />}>
                      <Route path="/cart" element={<Cart />} />
                      <Route path="/wishlist" element={<Wishlist />} />
                      <Route path="/checkout" element={<Checkout />} />
                      <Route path="/order-success" element={<OrderSuccess />} />
                      <Route path="/order-tracking/:id" element={<OrderTracking />} />
                      <Route path="/profile" element={<Profile />} />
                    </Route>
                  </Route>

                  {/* Admin Protected Routes */}
                  <Route element={<AdminRoute />}>
                    <Route element={<AdminLayout />}>
                      <Route path="/admin/dashboard" element={<AdminDashboard />} />
                      <Route path="/admin/products" element={<ProductManagement />} />
                      <Route path="/admin/orders" element={<OrderManagement />} />
                      <Route path="/admin/customers" element={<CustomerManagement />} />
                      <Route path="/admin/reports" element={<Reports />} />
                    </Route>
                  </Route>

                  {/* Fallback route */}
                  <Route path="*" element={<Navigate to="/" replace />} />
                </Routes>
              </OrderProvider>
            </WishlistProvider>
          </CartProvider>
        </AuthProvider>
      </ToastProvider>
    </Router>
  );
}

export default App;
