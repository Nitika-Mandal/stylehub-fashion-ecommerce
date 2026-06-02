import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { User, Package, Heart, LogOut, ArrowRight, ShoppingBag } from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import { useOrders } from "../../context/OrderContext";
import { useWishlist } from "../../context/WishlistContext";
import { useToast } from "../../context/ToastContext";

export const Profile = () => {
  const { user, logout } = useAuth();
  const { getCustomerOrders } = useOrders();
  const { wishlistItems } = useWishlist();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const customerOrders = getCustomerOrders(user?.id || "");

  const handleLogout = () => {
    logout();
    showToast("Logged out successfully.", "info");
    navigate("/login");
  };

  // Safe check if no user session
  if (!user) {
    return <Link to="/login" style={{ display: "block", textAlign: "center", padding: "80px" }}>Redirecting to Login...</Link>;
  }

  // Calculate some analytics for the customer profile
  const totalSpent = customerOrders
    .filter((o) => o.status === "Delivered" || o.status === "Shipped" || o.status === "Packed" || o.status === "Processing")
    .reduce((sum, o) => sum + o.total, 0);

  return (
    <div className="container" style={{ padding: "40px 24px 80px" }}>
      <style>{`
        .profile-layout { display: flex; gap: 40px; align-items: start; }
        .profile-sidebar-panel { width: 320px; flex-shrink: 0; }
        .profile-main-panel { flex-grow: 1; }
        .order-card {
          border: 1px solid var(--border-color);
          border-radius: var(--radius-md);
          background-color: var(--card-bg);
          padding: 24px;
          margin-bottom: 20px;
          transition: all var(--transition-fast);
        }
        .order-card:hover {
          box-shadow: var(--shadow-md);
          border-color: var(--text-muted);
        }
        @media (max-width: 1024px) {
          .profile-layout { flex-direction: column !important; }
          .profile-sidebar-panel { width: 100% !important; }
        }
      `}</style>

      <h1 style={{ fontSize: "36px", fontWeight: 800, marginBottom: "40px" }}>My Dashboard</h1>

      <div className="profile-layout">
        {/* Left Column - Profile Summary Card */}
        <aside className="profile-sidebar-panel" style={{
          backgroundColor: "var(--bg-secondary)",
          border: "1px solid var(--border-color)",
          borderRadius: "var(--radius-lg)",
          padding: "32px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center"
        }}>
          {/* Avatar circle */}
          <div style={{
            width: "80px",
            height: "80px",
            borderRadius: "50%",
            backgroundColor: "var(--primary-color)",
            color: "var(--bg-primary)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontWeight: 800,
            fontSize: "28px",
            marginBottom: "20px"
          }}>
            {user.name.charAt(0).toUpperCase()}
          </div>

          <h3 style={{ fontSize: "20px", fontWeight: 800, marginBottom: "4px" }}>{user.name}</h3>
          <p style={{ fontSize: "13px", color: "var(--text-muted)", marginBottom: "24px" }}>Member since {user.joinedDate || "May 2026"}</p>

          {/* Stats quick count cards */}
          <div style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "16px",
            width: "100%",
            marginBottom: "32px"
          }}>
            <div style={{ padding: "16px", borderRadius: "var(--radius-md)", backgroundColor: "var(--card-bg)", border: "1px solid var(--border-color)" }}>
              <span style={{ display: "block", fontSize: "24px", fontWeight: 800, color: "var(--accent-color)" }}>{wishlistItems.length}</span>
              <span style={{ fontSize: "11px", color: "var(--text-secondary)", fontWeight: 600 }}>Wishlist</span>
            </div>
            <div style={{ padding: "16px", borderRadius: "var(--radius-md)", backgroundColor: "var(--card-bg)", border: "1px solid var(--border-color)" }}>
              <span style={{ display: "block", fontSize: "24px", fontWeight: 800, color: "var(--primary-color)" }}>{customerOrders.length}</span>
              <span style={{ fontSize: "11px", color: "var(--text-secondary)", fontWeight: 600 }}>Orders Placed</span>
            </div>
          </div>

          {/* Customer contact info */}
          <div style={{ width: "100%", textAlign: "left", fontSize: "13px", borderTop: "1px solid var(--border-color)", paddingTop: "24px", marginBottom: "32px" }}>
            <p style={{ marginBottom: "12px", color: "var(--text-secondary)" }}>
              <strong>Email:</strong><br /> {user.email}
            </p>
            {user.phone && (
              <p style={{ color: "var(--text-secondary)" }}>
                <strong>Phone:</strong><br /> {user.phone}
              </p>
            )}
          </div>

          <button 
            onClick={handleLogout}
            className="btn btn-secondary"
            style={{ width: "100%", justifyContent: "center", color: "var(--danger)", borderColor: "rgba(239, 68, 68, 0.2)" }}
          >
            <LogOut size={16} /> Log Out Account
          </button>
        </aside>

        {/* Right Column - Order History */}
        <section className="profile-main-panel">
          <h2 style={{ fontSize: "24px", fontWeight: 800, marginBottom: "24px" }}>Order History</h2>

          {customerOrders.length === 0 ? (
            <div style={{
              textAlign: "center",
              padding: "60px 24px",
              border: "1px dashed var(--border-color)",
              borderRadius: "var(--radius-lg)",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: "16px"
            }}>
              <ShoppingBag size={48} style={{ color: "var(--text-muted)", opacity: 0.6 }} />
              <div>
                <h3 style={{ fontSize: "18px", fontWeight: 700, marginBottom: "6px" }}>No Orders Recorded</h3>
                <p style={{ color: "var(--text-secondary)", fontSize: "14px" }}>
                  You haven't checked out any orders yet. Head to the catalog and start shopping!
                </p>
              </div>
              <Link to="/shop" className="btn btn-primary btn-sm">
                Shop Collections
              </Link>
            </div>
          ) : (
            <div>
              {customerOrders.map((order) => (
                <div key={order.id} className="order-card">
                  {/* Order Top Bar details */}
                  <div style={{
                    display: "flex",
                    justifyContent: "space-between",
                    flexWrap: "wrap",
                    gap: "12px",
                    borderBottom: "1px solid var(--border-color)",
                    paddingBottom: "16px",
                    marginBottom: "16px"
                  }}>
                    <div>
                      <p style={{ fontSize: "12px", color: "var(--text-muted)" }}>Order Reference</p>
                      <h4 style={{ fontSize: "16px", fontWeight: 800 }}>#{order.id}</h4>
                    </div>
                    <div>
                      <p style={{ fontSize: "12px", color: "var(--text-muted)" }}>Date Placed</p>
                      <p style={{ fontSize: "14px", fontWeight: 600 }}>{order.date}</p>
                    </div>
                    <div>
                      <p style={{ fontSize: "12px", color: "var(--text-muted)" }}>Total Paid</p>
                      <p style={{ fontSize: "14px", fontWeight: 800, color: "var(--accent-color)" }}>Rs. {order.total.toLocaleString()}</p>
                    </div>
                    <div>
                      <p style={{ fontSize: "12px", color: "var(--text-muted)", marginBottom: "4px" }}>Logistics Status</p>
                      <span className={`badge ${
                        order.status === 'Delivered' ? 'badge-success' : 
                        order.status === 'Shipped' ? 'badge-info' : 'badge-warning'
                      }`} style={{ fontSize: "10px" }}>
                        {order.status}
                      </span>
                    </div>
                  </div>

                  {/* Order items lists thumbnail summary */}
                  <div style={{ display: "flex", flexWrap: "wrap", gap: "16px", alignItems: "center", justifyContent: "space-between" }}>
                    <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
                      {order.items.slice(0, 3).map((item) => (
                        <div key={`${item.id}-${item.selectedSize}`} style={{ position: "relative" }}>
                          <img 
                            src={item.image || "https://images.unsplash.com/photo-1596755094514-f87e34085b2c"} 
                            alt={item.name} 
                            style={{
                              width: "48px",
                              height: "60px",
                              objectFit: "cover",
                              borderRadius: "var(--radius-sm)",
                              border: "1px solid var(--border-color)"
                            }} 
                          />
                          {item.quantity > 1 && (
                            <span style={{
                              position: "absolute",
                              bottom: "-4px",
                              right: "-4px",
                              backgroundColor: "var(--primary-color)",
                              color: "var(--bg-primary)",
                              fontSize: "9px",
                              fontWeight: 800,
                              width: "16px",
                              height: "16px",
                              borderRadius: "50%",
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center"
                            }}>
                              x{item.quantity}
                            </span>
                          )}
                        </div>
                      ))}
                      {order.items.length > 3 && (
                        <div style={{
                          width: "48px",
                          height: "60px",
                          borderRadius: "var(--radius-sm)",
                          backgroundColor: "var(--bg-secondary)",
                          border: "1px solid var(--border-color)",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          fontSize: "12px",
                          fontWeight: 700,
                          color: "var(--text-secondary)"
                        }}>
                          +{order.items.length - 3}
                        </div>
                      )}
                    </div>

                    <Link 
                      to={`/order-tracking/${order.id}`} 
                      className="btn btn-secondary btn-sm"
                      style={{ gap: "6px" }}
                    >
                      Track Shipping <ArrowRight size={14} />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
};
