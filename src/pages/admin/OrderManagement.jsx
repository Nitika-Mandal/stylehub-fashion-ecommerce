import React, { useState } from "react";
import { Search, Eye, RefreshCw, X } from "lucide-react";
import { useOrders } from "../../context/OrderContext";
import { useToast } from "../../context/ToastContext";

export const OrderManagement = () => {
  const { orders, updateOrderStatus } = useOrders();
  const { showToast } = useToast();

  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [selectedOrder, setSelectedOrder] = useState(null);

  const handleStatusChange = (orderId, newStatus) => {
    updateOrderStatus(orderId, newStatus);
    showToast(`Order #${orderId} status set to: ${newStatus}`, "success");
    // Sync current modal detail status if visible
    if (selectedOrder && selectedOrder.id === orderId) {
      setSelectedOrder((prev) => ({ ...prev, status: newStatus }));
    }
  };

  const filteredOrders = orders.filter((o) => {
    const matchesSearch = 
      o.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      o.customerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      o.email.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesStatus = statusFilter === "All" || o.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  const statuses = ["Processing", "Packed", "Shipped", "Delivered"];

  return (
    <div style={{ paddingBottom: "60px" }}>
      <style>{`
        .orders-crud-table {
          width: 100%;
          border-collapse: collapse;
          font-size: 14px;
        }
        .orders-crud-table th {
          padding: 16px;
          font-weight: 700;
          color: var(--text-secondary);
          background-color: var(--bg-secondary);
          border-bottom: 2px solid var(--border-color);
        }
        .orders-crud-table td {
          padding: 16px;
          border-bottom: 1px solid var(--border-color);
          vertical-align: middle;
        }
        .orders-crud-table tr:hover {
          background-color: var(--bg-secondary);
        }
        .control-panel {
          display: flex;
          gap: 20px;
          align-items: center;
          margin-bottom: 30px;
          flex-wrap: wrap;
        }
        .order-status-select {
          padding: 6px 10px;
          border-radius: var(--radius-sm);
          border: 1px solid var(--border-color);
          background-color: var(--bg-primary);
          color: var(--text-primary);
          font-size: 12px;
          font-weight: 600;
          cursor: pointer;
          transition: all var(--transition-fast);
        }
        .order-status-select:focus {
          border-color: var(--primary-color);
        }
      `}</style>

      {/* Page Header */}
      <div style={{ marginBottom: "36px" }}>
        <h1 style={{ fontSize: "28px", fontWeight: 800, margin: 0 }}>Order Management</h1>
        <p style={{ color: "var(--text-secondary)", marginTop: "4px" }}>
          Monitor customer checkouts, print invoice receipts, and progress shipping logistics.
        </p>
      </div>

      {/* Control panel search & status filters */}
      <div className="control-panel">
        <div style={{
          padding: "16px 20px",
          borderRadius: "var(--radius-md)",
          border: "1px solid var(--border-color)",
          backgroundColor: "var(--card-bg)",
          display: "flex",
          alignItems: "center",
          position: "relative",
          width: "360px"
        }}>
          <input 
            type="text" 
            placeholder="Search Order ID, customer, email..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            style={{ width: "100%", paddingLeft: "30px", color: "var(--text-primary)" }}
          />
          <Search size={16} style={{ position: "absolute", left: "20px", color: "var(--text-muted)" }} />
        </div>

        {/* Status filters */}
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <span style={{ fontSize: "13px", fontWeight: 700, color: "var(--text-secondary)" }}>Status Filter:</span>
          <select 
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            style={{
              padding: "10px 16px",
              borderRadius: "var(--radius-md)",
              border: "1px solid var(--border-color)",
              backgroundColor: "var(--card-bg)",
              color: "var(--text-primary)",
              fontWeight: 600,
              cursor: "pointer"
            }}
          >
            <option value="All">All Shipping States</option>
            {statuses.map(s => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>
      </div>

      {/* Orders Table list */}
      <div style={{
        backgroundColor: "var(--card-bg)",
        border: "1px solid var(--border-color)",
        borderRadius: "var(--radius-lg)",
        overflow: "hidden",
        boxShadow: "var(--shadow-sm)"
      }}>
        <div style={{ overflowX: "auto" }}>
          <table className="orders-crud-table">
            <thead>
              <tr>
                <th style={{ paddingLeft: "24px" }}>Order Reference</th>
                <th>Customer Name</th>
                <th>Date Placed</th>
                <th>Subtotal</th>
                <th>Grand Total</th>
                <th>Logistics Status</th>
                <th>Logistics Progress</th>
                <th style={{ paddingRight: "24px", textAlign: "right" }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredOrders.length === 0 ? (
                <tr>
                  <td colSpan={8} style={{ padding: "48px 24px", textAlign: "center", color: "var(--text-secondary)" }}>
                    No customer orders found matching current criteria.
                  </td>
                </tr>
              ) : (
                filteredOrders.map((order) => (
                  <tr key={order.id}>
                    <td style={{ paddingLeft: "24px", fontWeight: 800 }}>#{order.id}</td>
                    
                    <td>
                      <div>
                        <span style={{ fontWeight: 700, display: "block" }}>{order.customerName}</span>
                        <span style={{ fontSize: "11px", color: "var(--text-muted)" }}>{order.email}</span>
                      </div>
                    </td>
                    
                    <td>{order.date}</td>
                    <td>Rs. {order.subtotal.toLocaleString()}</td>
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
                      <select 
                        value={order.status}
                        onChange={(e) => handleStatusChange(order.id, e.target.value)}
                        className="order-status-select"
                      >
                        {statuses.map(st => <option key={st} value={st}>{st}</option>)}
                      </select>
                    </td>

                    <td style={{ paddingRight: "24px", textAlign: "right" }}>
                      <button 
                        onClick={() => setSelectedOrder(order)}
                        className="btn-icon" 
                        style={{ width: "32px", height: "32px" }}
                        title="View Detailed Invoice"
                      >
                        <Eye size={14} />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Invoice Details Modal Overlay */}
      {selectedOrder && (
        <div style={{
          position: "fixed",
          inset: 0,
          backgroundColor: "rgba(0, 0, 0, 0.5)",
          backdropFilter: "blur(4px)",
          zIndex: 500,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "16px"
        }} onClick={() => setSelectedOrder(null)}>
          <div 
            style={{
              width: "100%",
              maxWidth: "650px",
              backgroundColor: "var(--bg-primary)",
              borderRadius: "var(--radius-lg)",
              padding: "40px",
              boxShadow: "var(--shadow-xl)"
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "24px", alignItems: "start" }}>
              <div>
                <h3 style={{ fontSize: "22px", fontWeight: 800 }}>Invoice Details</h3>
                <p style={{ fontSize: "12px", color: "var(--text-muted)" }}>Order Reference: #{selectedOrder.id}</p>
              </div>
              <button className="btn-icon" onClick={() => setSelectedOrder(null)} style={{ width: "32px", height: "32px" }}>
                <X size={16} />
              </button>
            </div>

            {/* Recipient Details */}
            <div style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "24px",
              padding: "20px",
              borderRadius: "var(--radius-md)",
              backgroundColor: "var(--bg-secondary)",
              border: "1px solid var(--border-color)",
              marginBottom: "24px"
            }}>
              <div>
                <h4 style={{ fontSize: "12px", fontWeight: 700, color: "var(--text-muted)", textTransform: "uppercase", marginBottom: "6px" }}>
                  Delivery Destination
                </h4>
                <p style={{ fontSize: "13px", color: "var(--text-secondary)", lineHeight: "1.5" }}>
                  <strong>{selectedOrder.customerName}</strong><br />
                  {selectedOrder.address}<br />
                  {selectedOrder.city}, {selectedOrder.postalCode}<br />
                  Phone: {selectedOrder.phone}
                </p>
              </div>
              <div>
                <h4 style={{ fontSize: "12px", fontWeight: 700, color: "var(--text-muted)", textTransform: "uppercase", marginBottom: "6px" }}>
                  Logistics Tracking
                </h4>
                <p style={{ fontSize: "13px", color: "var(--text-secondary)", marginBottom: "10px" }}>
                  Order Date: <strong>{selectedOrder.date}</strong><br />
                  Expected By: <strong>{selectedOrder.estimatedDelivery}</strong>
                </p>
                <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                  <span style={{ fontSize: "12px", fontWeight: 700 }}>Logistics Status:</span>
                  <select 
                    value={selectedOrder.status}
                    onChange={(e) => handleStatusChange(selectedOrder.id, e.target.value)}
                    className="order-status-select"
                  >
                    {statuses.map(st => <option key={st} value={st}>{st}</option>)}
                  </select>
                </div>
              </div>
            </div>

            {/* Items grid */}
            <h4 style={{ fontSize: "14px", fontWeight: 700, marginBottom: "12px" }}>Items Breakdown</h4>
            <div style={{ display: "flex", flexDirection: "column", gap: "12px", maxHeight: "160px", overflowY: "auto", borderBottom: "1px solid var(--border-color)", paddingBottom: "16px", marginBottom: "20px" }}>
              {selectedOrder.items.map((item, idx) => (
                <div key={idx} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: "13px" }}>
                  <div>
                    <span style={{ fontWeight: 600 }}>{item.name}</span>
                    <span style={{ color: "var(--text-muted)", fontSize: "11px", marginLeft: "8px" }}>
                      ({item.selectedSize} / {item.selectedColor})
                    </span>
                  </div>
                  <span style={{ fontWeight: 700 }}>
                    {item.quantity} x Rs. {item.price.toLocaleString()} = Rs. {(item.price * item.quantity).toLocaleString()}
                  </span>
                </div>
              ))}
            </div>

            {/* Price Calculations */}
            <div style={{ display: "flex", flexDirection: "column", gap: "8px", borderBottom: "1px solid var(--border-color)", paddingBottom: "16px", marginBottom: "16px", fontSize: "13px", textAlign: "right" }}>
              <p style={{ color: "var(--text-secondary)" }}>Subtotal: <strong>Rs. {selectedOrder.subtotal.toLocaleString()}</strong></p>
              <p style={{ color: "var(--text-secondary)" }}>Shipping: <strong>{selectedOrder.shipping === 0 ? "FREE" : `Rs. ${selectedOrder.shipping.toLocaleString()}`}</strong></p>
              <p style={{ color: "var(--text-secondary)" }}>Taxes (8%): <strong>Rs. {selectedOrder.tax.toLocaleString()}</strong></p>
            </div>

            <div style={{ display: "flex", justifyContent: "space-between", fontWeight: 800, fontSize: "16px" }}>
              <span>Total Bill Collected</span>
              <span style={{ color: "var(--accent-color)" }}>Rs. {selectedOrder.total.toLocaleString()}</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
