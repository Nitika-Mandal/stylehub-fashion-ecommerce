import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { Package, Truck, Compass, CheckCircle, ArrowLeft, Loader2, Calendar } from "lucide-react";
import { useOrders } from "../../context/OrderContext";

export const OrderTracking = () => {
  const { id } = useParams();
  const { orders } = useOrders();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    const timer = setTimeout(() => {
      const foundOrder = orders.find((o) => o.id === id);
      setOrder(foundOrder);
      setLoading(false);
    }, 400);

    return () => clearTimeout(timer);
  }, [id, orders]);

  // Order timeline stages
  const stages = [
    { label: "Order Placed", statusKey: "Processing", icon: <Package size={18} />, desc: "We received your order parameters." },
    { label: "Processing", statusKey: "Processing", icon: <Loader2 size={18} />, desc: "Validating inventory and authorization." },
    { label: "Packed", statusKey: "Packed", icon: <Package size={18} />, desc: "Your parcel was carefully packaged." },
    { label: "Shipped", statusKey: "Shipped", icon: <Truck size={18} />, desc: "Parcel handed to courier for dispatch." },
    { label: "Delivered", statusKey: "Delivered", icon: <CheckCircle size={18} />, desc: "Order successfully delivered!" }
  ];

  // Helper to map order status index
  const getStatusIndex = (status) => {
    const statusMap = {
      "Processing": 1,
      "Packed": 2,
      "Shipped": 3,
      "Delivered": 4
    };
    return statusMap[status] || 0;
  };

  if (loading) {
    return (
      <div className="container" style={{ padding: "80px 24px", textAlign: "center" }}>
        <Loader2 className="animate-spin" size={48} style={{ color: "var(--accent-color)", margin: "0 auto 16px" }} />
        <p style={{ color: "var(--text-secondary)" }}>Fetching tracking information...</p>
      </div>
    );
  }

  if (!order) {
    return (
      <div className="container" style={{ padding: "80px 24px", textAlign: "center", maxWidth: "600px" }}>
        <h3 style={{ fontSize: "22px", fontWeight: 700, marginBottom: "12px" }}>Order Not Found</h3>
        <p style={{ color: "var(--text-secondary)", marginBottom: "24px" }}>
          We couldn't locate any order with ID: <strong>{id}</strong>. Make sure you entered a valid order reference.
        </p>
        <Link to="/profile" className="btn btn-primary">
          Back to Order History
        </Link>
      </div>
    );
  }

  const activeIndex = getStatusIndex(order.status);

  return (
    <div className="container" style={{ padding: "40px 24px 80px", maxWidth: "800px" }}>
      {/* Back button */}
      <Link to="/profile" style={{ display: "inline-flex", alignItems: "center", gap: "8px", color: "var(--text-secondary)", fontWeight: 600, marginBottom: "32px" }}>
        <ArrowLeft size={16} /> Back to Profile
      </Link>

      <div style={{
        backgroundColor: "var(--card-bg)",
        border: "1px solid var(--border-color)",
        borderRadius: "var(--radius-lg)",
        padding: "40px",
        boxShadow: "var(--shadow-md)"
      }}>
        {/* Header details */}
        <div style={{
          display: "flex",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: "16px",
          borderBottom: "1px solid var(--border-color)",
          paddingBottom: "24px",
          marginBottom: "32px"
        }}>
          <div>
            <span style={{ fontSize: "12px", color: "var(--text-muted)", fontWeight: 700, textTransform: "uppercase" }}>
              Active Shipment
            </span>
            <h1 style={{ fontSize: "28px", fontWeight: 800, margin: "4px 0 0", color: "var(--text-primary)" }}>
              Track Order #{order.id}
            </h1>
          </div>
          <div style={{ textAlign: "right" }}>
            <span className={`badge ${order.status === 'Delivered' ? 'badge-success' : 'badge-info'}`} style={{ marginBottom: "6px" }}>
              {order.status}
            </span>
            <p style={{ fontSize: "12px", color: "var(--text-muted)" }}>Ordered on {order.date}</p>
          </div>
        </div>

        {/* Estimated Delivery Bar */}
        <div style={{
          padding: "20px",
          borderRadius: "var(--radius-md)",
          backgroundColor: "var(--bg-secondary)",
          border: "1px solid var(--border-color)",
          display: "flex",
          alignItems: "center",
          gap: "16px",
          marginBottom: "48px"
        }}>
          <Calendar size={24} style={{ color: "var(--accent-color)" }} />
          <div>
            <h4 style={{ fontSize: "14px", fontWeight: 700, margin: 0 }}>Estimated Delivery Window</h4>
            <p style={{ fontSize: "13px", color: "var(--text-secondary)", margin: "2px 0 0" }}>
              Your package is expected to arrive on or before <strong>{order.estimatedDelivery}</strong>.
            </p>
          </div>
        </div>

        {/* Horizontal Tracking timeline - Desktop */}
        <div className="tracking-timeline-desktop" style={{
          display: "flex",
          justifyContent: "space-between",
          position: "relative",
          marginBottom: "60px",
          padding: "0 10px"
        }}>
          <style>{`
            .timeline-stage { display: flex; flex-direction: column; align-items: center; text-align: center; width: 120px; z-index: 2; position: relative; }
            .timeline-line {
              position: absolute;
              top: 20px;
              left: 60px;
              right: 60px;
              height: 4px;
              background-color: var(--border-color);
              z-index: 1;
            }
            .timeline-line-active {
              position: absolute;
              top: 0;
              left: 0;
              height: 100%;
              background-color: var(--accent-color);
              transition: width 0.4s ease;
            }
            .stage-node {
              width: 40px;
              height: 40px;
              border-radius: 50%;
              background-color: var(--bg-primary);
              border: 3px solid var(--border-color);
              display: flex;
              alignItems: center;
              justify-content: center;
              color: var(--text-muted);
              margin-bottom: 12px;
              transition: all 0.3s ease;
            }
            .stage-node.completed {
              border-color: var(--accent-color);
              background-color: var(--accent-color);
              color: #111827;
              box-shadow: 0 0 0 6px rgba(245, 158, 11, 0.15);
            }
            .stage-node.current {
              border-color: var(--accent-color);
              color: var(--accent-color);
              animation: pulse-node 2s infinite;
            }
            @keyframes pulse-node {
              0% { box-shadow: 0 0 0 0 rgba(245, 158, 11, 0.4); }
              70% { box-shadow: 0 0 0 8px rgba(245, 158, 11, 0); }
              100% { box-shadow: 0 0 0 0 rgba(245, 158, 11, 0); }
            }
            @media (max-width: 650px) {
              .tracking-timeline-desktop { display: none !important; }
              .tracking-timeline-mobile { display: flex !important; }
            }
          `}</style>

          {/* Background connectors */}
          <div className="timeline-line">
            <div 
              className="timeline-line-active"
              style={{ width: `${(activeIndex / (stages.length - 1)) * 100}%` }}
            />
          </div>

          {/* Timeline Nodes */}
          {stages.map((stage, index) => {
            const isCompleted = index <= activeIndex;
            const isCurrent = index === activeIndex && order.status !== "Delivered";
            
            return (
              <div key={stage.label} className="timeline-stage">
                <div className={`stage-node ${isCompleted ? 'completed' : ''} ${isCurrent ? 'current' : ''}`}>
                  {stage.icon}
                </div>
                <h4 style={{ fontSize: "13px", fontWeight: 700, color: isCompleted ? "var(--text-primary)" : "var(--text-muted)", margin: "0 0 4px" }}>
                  {stage.label}
                </h4>
                <p style={{ fontSize: "10px", color: "var(--text-muted)", lineHeight: 1.2 }}>{stage.desc}</p>
              </div>
            );
          })}
        </div>

        {/* Vertical Timeline - Mobile */}
        <div className="tracking-timeline-mobile" style={{
          display: "none",
          flexDirection: "column",
          gap: "24px",
          position: "relative",
          paddingLeft: "16px"
        }}>
          {/* Vertical Connector line */}
          <div style={{
            position: "absolute",
            left: "31px",
            top: "16px",
            bottom: "16px",
            width: "3px",
            backgroundColor: "var(--border-color)"
          }}>
            <div style={{
              width: "100%",
              height: `${(activeIndex / (stages.length - 1)) * 100}%`,
              backgroundColor: "var(--accent-color)"
            }} />
          </div>

          {stages.map((stage, index) => {
            const isCompleted = index <= activeIndex;
            const isCurrent = index === activeIndex && order.status !== "Delivered";
            
            return (
              <div key={stage.label} style={{ display: "flex", gap: "16px", position: "relative", zIndex: 2 }}>
                <div 
                  className={`stage-node ${isCompleted ? 'completed' : ''} ${isCurrent ? 'current' : ''}`}
                  style={{ width: "32px", height: "32px", margin: 0, flexShrink: 0 }}
                >
                  {stage.icon}
                </div>
                <div>
                  <h4 style={{ fontSize: "14px", fontWeight: 700, color: isCompleted ? "var(--text-primary)" : "var(--text-muted)", margin: 0 }}>
                    {stage.label}
                  </h4>
                  <p style={{ fontSize: "12px", color: "var(--text-muted)", marginTop: "2px" }}>{stage.desc}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Package summary items checklist */}
        <div style={{
          borderTop: "1px solid var(--border-color)",
          paddingTop: "32px",
          marginTop: "32px"
        }}>
          <h3 style={{ fontSize: "18px", fontWeight: 700, marginBottom: "20px" }}>Parcel Contents</h3>
          <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            {order.items.map((item) => (
              <div key={`${item.id}-${item.selectedSize}-${item.selectedColor}`} style={{ display: "flex", justifyBetween: "space-between", justifyContent: "space-between", alignItems: "center" }}>
                <div>
                  <p style={{ fontWeight: 700, fontSize: "14px" }}>{item.name}</p>
                  <p style={{ fontSize: "12px", color: "var(--text-muted)" }}>
                    Size: {item.selectedSize} • Qty: {item.quantity}
                  </p>
                </div>
                <span style={{ fontWeight: 800, fontSize: "14px" }}>
                  Rs. {(item.price * item.quantity).toLocaleString()}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
