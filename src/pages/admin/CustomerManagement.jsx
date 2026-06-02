import React, { useState } from "react";
import { Search, X, Mail, Phone, Calendar } from "lucide-react";
import { useAuth } from "../../context/AuthContext";

export const CustomerManagement = () => {
  const { registeredCustomers } = useAuth();
  const [searchQuery, setSearchQuery] = useState("");

  const filteredCustomers = registeredCustomers.filter((c) =>
    c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.email.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div style={{ paddingBottom: "60px" }}>
      <style>{`
        .customers-table {
          width: 100%;
          border-collapse: collapse;
          font-size: 14px;
        }
        .customers-table th {
          padding: 16px;
          font-weight: 700;
          color: var(--text-secondary);
          background-color: var(--bg-secondary);
          border-bottom: 2px solid var(--border-color);
        }
        .customers-table td {
          padding: 16px;
          border-bottom: 1px solid var(--border-color);
          vertical-align: middle;
        }
        .customers-table tr:hover {
          background-color: var(--bg-secondary);
        }
        .customer-avatar {
          width: 36px;
          height: 36px;
          border-radius: 50%;
          backgroundColor: var(--accent-color);
          color: #111827;
          display: flex;
          align-items: center;
          justify-content: center;
          fontWeight: 800;
          font-size: 14px;
        }
      `}</style>

      {/* Page Header */}
      <div style={{ marginBottom: "36px" }}>
        <h1 style={{ fontSize: "28px", fontWeight: 800, margin: 0 }}>Customer Management</h1>
        <p style={{ color: "var(--text-secondary)", marginTop: "4px" }}>
          Explore registered customer profiles, joined timestamps, order metrics, and total revenue spend contributions.
        </p>
      </div>

      {/* Search Input Filter */}
      <div style={{
        padding: "16px 20px",
        borderRadius: "var(--radius-md)",
        border: "1px solid var(--border-color)",
        backgroundColor: "var(--card-bg)",
        marginBottom: "24px",
        display: "flex",
        alignItems: "center",
        position: "relative",
        maxWidth: "400px"
      }}>
        <input 
          type="text" 
          placeholder="Search name, email address..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          style={{ width: "100%", paddingLeft: "30px", color: "var(--text-primary)" }}
        />
        <Search size={16} style={{ position: "absolute", left: "20px", color: "var(--text-muted)" }} />
        {searchQuery && (
          <button onClick={() => setSearchQuery("")} style={{ position: "absolute", right: "20px" }}>
            <X size={14} />
          </button>
        )}
      </div>

      {/* Customers Table list */}
      <div style={{
        backgroundColor: "var(--card-bg)",
        border: "1px solid var(--border-color)",
        borderRadius: "var(--radius-lg)",
        overflow: "hidden",
        boxShadow: "var(--shadow-sm)"
      }}>
        <div style={{ overflowX: "auto" }}>
          <table className="customers-table">
            <thead>
              <tr>
                <th style={{ paddingLeft: "24px" }}>Customer</th>
                <th>Email Address</th>
                <th>Phone Number</th>
                <th>Joined Date</th>
                <th>Total Orders</th>
                <th style={{ paddingRight: "24px", textAlign: "right" }}>Total Revenue Spent</th>
              </tr>
            </thead>
            <tbody>
              {filteredCustomers.length === 0 ? (
                <tr>
                  <td colSpan={6} style={{ padding: "48px 24px", textAlign: "center", color: "var(--text-secondary)" }}>
                    No registered customers found matching current criteria.
                  </td>
                </tr>
              ) : (
                filteredCustomers.map((customer) => (
                  <tr key={customer.id}>
                    {/* Name block */}
                    <td style={{ display: "flex", gap: "12px", alignItems: "center", paddingLeft: "24px" }}>
                      <div className="customer-avatar">
                        {customer.name.charAt(0).toUpperCase()}
                      </div>
                      <div>
                        <span style={{ fontWeight: 700, color: "var(--text-primary)", display: "block" }}>{customer.name}</span>
                        <span style={{ fontSize: "11px", color: "var(--text-muted)" }}>ID: {customer.id}</span>
                      </div>
                    </td>

                    <td>
                      <span style={{ display: "inline-flex", alignItems: "center", gap: "6px" }}>
                        <Mail size={13} style={{ color: "var(--text-muted)" }} /> {customer.email}
                      </span>
                    </td>

                    <td>
                      <span style={{ display: "inline-flex", alignItems: "center", gap: "6px" }}>
                        <Phone size={13} style={{ color: "var(--text-muted)" }} /> {customer.phone || "N/A"}
                      </span>
                    </td>

                    <td>
                      <span style={{ display: "inline-flex", alignItems: "center", gap: "6px" }}>
                        <Calendar size={13} style={{ color: "var(--text-muted)" }} /> {customer.joinedDate}
                      </span>
                    </td>

                    <td style={{ fontWeight: 600 }}>
                      {customer.totalOrders || 0} orders
                    </td>

                    <td style={{ paddingRight: "24px", textAlign: "right", fontWeight: 800, color: "var(--success)" }}>
                      Rs. {(customer.totalSpent || 0).toLocaleString()}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
