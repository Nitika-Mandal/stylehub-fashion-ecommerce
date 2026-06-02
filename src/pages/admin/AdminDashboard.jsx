import React, { useState } from "react";
import { Link } from "react-router-dom";
import { 
  ShoppingBag, Truck, Users, DollarSign, ArrowUpRight, ArrowRight, Eye, ClipboardList
} from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import { useOrders } from "../../context/OrderContext";
import { mockProducts } from "../../data/products";

export const AdminDashboard = () => {
  const { registeredCustomers } = useAuth();
  const { orders, updateOrderStatus } = useOrders();

  // Selected order details popup modal
  const [selectedOrder, setSelectedOrder] = useState(null);

  // 1. Calculations
  const totalProductsCount = mockProducts.length;
  const totalOrdersCount = orders.length;
  const totalCustomersCount = registeredCustomers.length;
  const totalRevenue = orders.reduce((sum, o) => sum + o.total, 0);

  const recentOrders = orders.slice(0, 5);

  const stats = [
    { label: "Total Revenue", value: `Rs. ${totalRevenue.toLocaleString()}`, icon: <DollarSign size={24} />, color: "#10B981", bg: "var(--success-bg)" },
    { label: "Total Orders", value: totalOrdersCount, icon: <Truck size={24} />, color: "#3B82F6", bg: "var(--info-bg)" },
    { label: "Registered Customers", value: totalCustomersCount, icon: <Users size={24} />, color: "#F59E0B", bg: "var(--warning-bg)" },
    { label: "Catalog Products", value: totalProductsCount, icon: <ShoppingBag size={24} />, color: "#8B5CF6", bg: "rgba(139, 92, 246, 0.1)" }
  ];

  return (
    <div style={{ paddingBottom: "60px" }}>
      <style>{`
        .admin-stats-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
          gap: 24px;
          margin-bottom: 40px;
        }
        .admin-card {
          background-color: var(--card-bg);
          border: 1px solid var(--border-color);
          border-radius: var(--radius-md);
          padding: 24px;
          display: flex;
          align-items: center;
          gap: 20px;
          box-shadow: var(--shadow-sm);
        }
        .admin-table {
          width: 100%;
          border-collapse: collapse;
          text-align: left;
          font-size: 14px;
        }
        .admin-table th {
          padding: 16px;
          font-weight: 700;
          color: var(--text-secondary);
          border-bottom: 2px solid var(--border-color);
          background-color: var(--bg-secondary);
        }
        .admin-table td {
          padding: 16px;
          border-bottom: 1px solid var(--border-color);
          color: var(--text-primary);
        }
        .admin-table tr:hover {
          background-color: var(--bg-secondary);
        }
        .popup-overlay {
          position: fixed;
          inset: 0;
          background-color: rgba(0, 0, 0, 0.5);
          backdrop-filter: blur(4px);
          z-index: 500;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 16px;
        }
      `}</style>

      {/* Header section */}
      <div style={{ marginBottom: "36px" }}>
        <h1 style={{ fontSize: "28px", fontWeight: 800, margin: 0 }}>Dashboard Overview</h1>
        <p style={{ color: "var(--text-secondary)", marginTop: "4px" }}>
          Real-time metrics, revenue breakdowns, and logistics tracking for StyleHub.
        </p>
      </div>

      {/* Statistics Cards Grid */}
      <div className="admin-stats-grid">
        {stats.map((s, index) => (
          <div key={index} className="admin-card">
            <div style={{
              width: "48px",
              height: "48px",
              borderRadius: "var(--radius-md)",
              backgroundColor: s.bg,
              color: s.color,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0
            }}>
              {s.icon}
            </div>
            <div>
              <p style={{ fontSize: "13px", color: "var(--text-secondary)", fontWeight: 600 }}>{s.label}</p>
              <h3 style={{ fontSize: "26px", fontWeight: 800, marginTop: "2px" }}>{s.value}</h3>
            </div>
          </div>
        ))}
      </div>

      {/* Dashboard Lists layout */}
      <div style={{
        display: "grid",
        gridTemplateColumns: "2fr 1fr",
        gap: "30px",
        alignItems: "start"
      }}>
        <style>{`
          @media (max-width: 1024px) {
            div[style*="gridTemplateColumns: 2fr 1fr"] {
              grid-template-columns: 1fr !important;
            }
          }
        `}</style>

        {/* Left Card - Recent Orders Table */}
        <div style={{
          backgroundColor: "var(--card-bg)",
          border: "1px solid var(--border-color)",
          borderRadius: "var(--radius-lg)",
          padding: "32px",
          boxShadow: "var(--shadow-sm)"
        }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "24px" }}>
            <h3 style={{ fontSize: "18px", fontWeight: 700 }}>Recent Sales Orders</h3>
            <Link to="/admin/orders" className="btn btn-secondary btn-sm" style={{ gap: "4px" }}>
              Manage Orders <ArrowRight size={14} />
            </Link>
          </div>

          <div style={{ overflowX: "auto" }}>
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Order ID</th>
                  <th>Customer</th>
                  <th>Date</th>
                  <th>Total</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {recentOrders.map((order) => (
                  <tr key={order.id}>
                    <td style={{ fontWeight: 700 }}>#{order.id}</td>
                    <td>{order.customerName}</td>
                    <td>{order.date}</td>
                    <td style={{ fontWeight: 700, color: "var(--success)" }}>Rs. {order.total.toLocaleString()}</td>
                    <td>
                      <span className={`badge ${
                        order.status === 'Delivered' ? 'badge-success' : 
                        order.status === 'Shipped' ? 'badge-info' : 'badge-warning'
                      }`}>
                        {order.status}
                      </span>
                    </td>
                    <td>
                      <button 
                        onClick={() => setSelectedOrder(order)}
                        className="btn-icon" 
                        style={{ width: "30px", height: "30px" }}
                        title="View Details"
                      >
                        <Eye size={14} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Right Card - Quick logistics summaries */}
        <div style={{
          backgroundColor: "var(--card-bg)",
          border: "1px solid var(--border-color)",
          borderRadius: "var(--radius-lg)",
          padding: "32px",
          boxShadow: "var(--shadow-sm)"
        }}>
          <h3 style={{ fontSize: "18px", fontWeight: 700, marginBottom: "20px" }}>Logistics Summary</h3>
          <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", padding: "14px", borderRadius: "var(--radius-sm)", backgroundColor: "var(--bg-secondary)", border: "1px solid var(--border-color)" }}>
              <span style={{ fontSize: "14px", fontWeight: 600, color: "var(--text-secondary)" }}>Processing</span>
              <span style={{ fontWeight: 800, color: "var(--warning)" }}>
                {orders.filter((o) => o.status === "Processing").length} orders
              </span>
            </div>
            
            <div style={{ display: "flex", justifyContent: "space-between", padding: "14px", borderRadius: "var(--radius-sm)", backgroundColor: "var(--bg-secondary)", border: "1px solid var(--border-color)" }}>
              <span style={{ fontSize: "14px", fontWeight: 600, color: "var(--text-secondary)" }}>Packed</span>
              <span style={{ fontWeight: 800, color: "var(--info)" }}>
                {orders.filter((o) => o.status === "Packed").length} orders
              </span>
            </div>

            <div style={{ display: "flex", justifyContent: "space-between", padding: "14px", borderRadius: "var(--radius-sm)", backgroundColor: "var(--bg-secondary)", border: "1px solid var(--border-color)" }}>
              <span style={{ fontSize: "14px", fontWeight: 600, color: "var(--text-secondary)" }}>Shipped</span>
              <span style={{ fontWeight: 800, color: "var(--info)" }}>
                {orders.filter((o) => o.status === "Shipped").length} orders
              </span>
            </div>

            <div style={{ display: "flex", justifyContent: "space-between", padding: "14px", borderRadius: "var(--radius-sm)", backgroundColor: "var(--bg-secondary)", border: "1px solid var(--border-color)" }}>
              <span style={{ fontSize: "14px", fontWeight: 600, color: "var(--text-secondary)" }}>Delivered</span>
              <span style={{ fontWeight: 800, color: "var(--success)" }}>
                {orders.filter((o) => o.status === "Delivered").length} orders
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Order Details Modal Popup */}
      {selectedOrder && (
        <div className="popup-overlay" onClick={() => setSelectedOrder(null)}>
          <div 
            style={{
              width: "100%",
              maxWidth: "600px",
              backgroundColor: "var(--bg-primary)",
              borderRadius: "var(--radius-lg)",
              padding: "36px",
              boxShadow: "var(--shadow-xl)"
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "20px", alignItems: "start" }}>
              <div>
                <h3 style={{ fontSize: "20px", fontWeight: 800 }}>Order Details</h3>
                <p style={{ fontSize: "12px", color: "var(--text-muted)" }}>Reference ID: #{selectedOrder.id}</p>
              </div>
              <span className={`badge ${selectedOrder.status === 'Delivered' ? 'badge-success' : 'badge-warning'}`}>
                {selectedOrder.status}
              </span>
            </div>

            {/* Recipient Details */}
            <div style={{ padding: "16px", borderRadius: "var(--radius-md)", backgroundColor: "var(--bg-secondary)", border: "1px solid var(--border-color)", marginBottom: "24px" }}>
              <h4 style={{ fontSize: "13px", fontWeight: 700, marginBottom: "8px" }}>Recipient Information</h4>
              <p style={{ fontSize: "13px", color: "var(--text-secondary)", lineHeight: "1.5" }}>
                <strong>Name:</strong> {selectedOrder.customerName}<br />
                <strong>Email:</strong> {selectedOrder.email}<br />
                <strong>Destination:</strong> {selectedOrder.address}, {selectedOrder.city}, {selectedOrder.postalCode}
              </p>
            </div>

            {/* Items Purchased List */}
            <h4 style={{ fontSize: "14px", fontWeight: 700, marginBottom: "12px" }}>Items Purchased</h4>
            <div style={{ display: "flex", flexDirection: "column", gap: "10px", maxHeight: "150px", overflowY: "auto", borderBottom: "1px solid var(--border-color)", paddingBottom: "16px", marginBottom: "16px" }}>
              {selectedOrder.items.map((item, idx) => (
                <div key={idx} style={{ display: "flex", justifyContent: "space-between", fontSize: "13px" }}>
                  <span>{item.name} (x{item.quantity}) - {item.selectedSize}</span>
                  <span style={{ fontWeight: 700 }}>Rs. {(item.price * item.quantity).toLocaleString()}</span>
                </div>
              ))}
            </div>

            <div style={{ display: "flex", justifyContent: "space-between", fontWeight: 800, fontSize: "15px", marginBottom: "32px" }}>
              <span>Grand Total</span>
              <span style={{ color: "var(--accent-color)" }}>Rs. {selectedOrder.total.toLocaleString()}</span>
            </div>

            <button onClick={() => setSelectedOrder(null)} className="btn btn-primary" style={{ width: "100%", justifyContent: "center" }}>
              Close Details View
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
