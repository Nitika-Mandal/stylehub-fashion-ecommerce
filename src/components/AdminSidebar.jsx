import React from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { 
  LayoutGrid, ShoppingBag, Truck, Users, BarChart3, LogOut, ShoppingCart
} from "lucide-react";
import { useAuth } from "../context/AuthContext";

export const AdminSidebar = () => {
  const { logout, user } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const navItems = [
    { name: "Dashboard", path: "/admin/dashboard", icon: <LayoutGrid size={20} /> },
    { name: "Products", path: "/admin/products", icon: <ShoppingBag size={20} /> },
    { name: "Orders", path: "/admin/orders", icon: <Truck size={20} /> },
    { name: "Customers", path: "/admin/customers", icon: <Users size={20} /> },
    { name: "Reports", path: "/admin/reports", icon: <BarChart3 size={20} /> }
  ];

  return (
    <aside style={{
      width: "260px",
      minHeight: "100vh",
      backgroundColor: "var(--primary-color)",
      color: "var(--bg-primary)",
      display: "flex",
      flexDirection: "column",
      position: "fixed",
      left: 0,
      top: 0,
      bottom: 0,
      zIndex: 90,
      borderRight: "1px solid var(--border-color)",
      padding: "24px 0"
    }}>
      {/* Brand Logo */}
      <div style={{ padding: "0 24px", marginBottom: "40px" }}>
        <Link to="/" style={{ display: "flex", alignItems: "center" }}>
          <span style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: "24px",
            fontWeight: 800,
            letterSpacing: "-0.5px",
            color: "#ffffff"
          }}>
            Style<span style={{ color: "var(--accent-color)" }}>Hub</span>
          </span>
          <span style={{ 
            fontSize: "9px", 
            fontWeight: 800, 
            backgroundColor: "var(--accent-color)", 
            color: "#111827", 
            padding: "2px 6px", 
            borderRadius: "4px", 
            marginLeft: "8px",
            textTransform: "uppercase"
          }}>
            Admin
          </span>
        </Link>
      </div>

      {/* Admin Profile Details */}
      <div style={{
        padding: "0 24px 24px",
        margin: "0 16px 24px",
        borderBottom: "1px solid rgba(255, 255, 255, 0.1)",
        display: "flex",
        alignItems: "center",
        gap: "12px"
      }}>
        <div style={{
          width: "44px",
          height: "44px",
          borderRadius: "50%",
          backgroundColor: "var(--accent-color)",
          color: "#111827",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontWeight: 800,
          fontSize: "16px"
        }}>
          AD
        </div>
        <div style={{ overflow: "hidden" }}>
          <p style={{ fontWeight: 700, fontSize: "14px", color: "#ffffff", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
            {user?.name || "Admin"}
          </p>
          <p style={{ fontSize: "11px", color: "var(--text-muted)", textTransform: "capitalize" }}>
            Store Owner
          </p>
        </div>
      </div>

      {/* Navigation Items */}
      <nav style={{ display: "flex", flexDirection: "column", gap: "6px", flexGrow: 1, padding: "0 16px" }}>
        {navItems.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <Link
              key={item.name}
              to={item.path}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "14px",
                padding: "12px 16px",
                borderRadius: "var(--radius-md)",
                fontSize: "14px",
                fontWeight: 600,
                color: isActive ? "#ffffff" : "var(--text-secondary)",
                backgroundColor: isActive ? "rgba(255, 255, 255, 0.1)" : "transparent",
                transition: "all var(--transition-fast)"
              }}
              onMouseEnter={(e) => {
                if (!isActive) {
                  e.currentTarget.style.backgroundColor = "rgba(255, 255, 255, 0.05)";
                  e.currentTarget.style.color = "#ffffff";
                }
              }}
              onMouseLeave={(e) => {
                if (!isActive) {
                  e.currentTarget.style.backgroundColor = "transparent";
                  e.currentTarget.style.color = "var(--text-secondary)";
                }
              }}
            >
              {item.icon}
              <span>{item.name}</span>
            </Link>
          );
        })}
      </nav>

      {/* Sidebar Footer Operations */}
      <div style={{ padding: "0 16px" }}>
        <Link
          to="/"
          style={{
            display: "flex",
            alignItems: "center",
            gap: "14px",
            padding: "12px 16px",
            borderRadius: "var(--radius-md)",
            fontSize: "14px",
            fontWeight: 600,
            color: "var(--text-secondary)",
            marginBottom: "8px",
            transition: "all var(--transition-fast)"
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.backgroundColor = "rgba(255, 255, 255, 0.05)";
            e.currentTarget.style.color = "#ffffff";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = "transparent";
            e.currentTarget.style.color = "var(--text-secondary)";
          }}
        >
          <ShoppingCart size={20} />
          <span>View Front Store</span>
        </Link>

        <button
          onClick={handleLogout}
          style={{
            display: "flex",
            alignItems: "center",
            gap: "14px",
            width: "100%",
            padding: "12px 16px",
            borderRadius: "var(--radius-md)",
            fontSize: "14px",
            fontWeight: 600,
            color: "#ef4444",
            textAlign: "left",
            transition: "all var(--transition-fast)"
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.backgroundColor = "rgba(239, 68, 68, 0.1)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = "transparent";
          }}
        >
          <LogOut size={20} />
          <span>Log Out</span>
        </button>
      </div>
    </aside>
  );
};
