import React, { useEffect, useState } from "react";
import { useLocation, Link, Navigate } from "react-router-dom";
import { CheckCircle2, Package, Calendar, ArrowRight, Home } from "lucide-react";

export const OrderSuccess = () => {
  const location = useLocation();
  const order = location.state?.order;
  
  // Custom JS confetti state to make it look visually stunning!
  const [particles, setParticles] = useState([]);

  useEffect(() => {
    if (!order) return;

    // Build some custom visual celebratory particles!
    const colors = ["#F59E0B", "#10B981", "#3B82F6", "#EF4444", "#8B5CF6"];
    const newParticles = Array.from({ length: 80 }).map((_, i) => ({
      id: i,
      x: Math.random() * 100, // percentage of screen
      y: Math.random() * -20 - 5, // starting above screen
      size: Math.random() * 8 + 6,
      color: colors[Math.floor(Math.random() * colors.length)],
      delay: Math.random() * 3,
      duration: Math.random() * 3 + 2,
      rotation: Math.random() * 360
    }));
    setParticles(newParticles);
  }, [order]);

  // Safeguard: If user directly navigates here without checkout redirect, send home
  if (!order) {
    return <Navigate to="/" replace />;
  }

  return (
    <div className="container" style={{ padding: "80px 24px", maxWidth: "700px", position: "relative" }}>
      {/* Custom Confetti Layer */}
      <div style={{
        position: "fixed",
        inset: 0,
        pointerEvents: "none",
        zIndex: 999,
        overflow: "hidden"
      }}>
        {particles.map((p) => (
          <div 
            key={p.id}
            style={{
              position: "absolute",
              width: `${p.size}px`,
              height: `${p.size / 2}px`,
              backgroundColor: p.color,
              left: `${p.x}vw`,
              top: `${p.y}vh`,
              opacity: 0.8,
              transform: `rotate(${p.rotation}deg)`,
              borderRadius: "2px",
              animation: `confetti-fall-${p.id} ${p.duration}s linear ${p.delay}s infinite`
            }}
          >
            <style>{`
              @keyframes confetti-fall-${p.id} {
                0% {
                  top: -5vh;
                  transform: translateX(0) rotate(${p.rotation}deg);
                }
                100% {
                  top: 105vh;
                  transform: translateX(${(Math.random() - 0.5) * 200}px) rotate(${p.rotation + 720}deg);
                }
              }
            `}</style>
          </div>
        ))}
      </div>

      <div style={{
        backgroundColor: "var(--card-bg)",
        border: "1px solid var(--border-color)",
        borderRadius: "var(--radius-lg)",
        padding: "48px",
        boxShadow: "var(--shadow-xl)",
        textAlign: "center"
      }}>
        {/* Success Icon */}
        <div style={{
          display: "inline-flex",
          alignItems: "center",
          justifyContent: "center",
          width: "72px",
          height: "72px",
          borderRadius: "50%",
          backgroundColor: "var(--success-bg)",
          color: "var(--success)",
          marginBottom: "24px"
        }}>
          <CheckCircle2 size={40} />
        </div>

        <h1 style={{ fontSize: "32px", fontWeight: 800, margin: "0 0 12px", color: "var(--text-primary)" }}>
          Thank You For Your Order!
        </h1>
        <p style={{ color: "var(--text-secondary)", fontSize: "15px", lineHeight: "1.6", marginBottom: "36px", maxWidth: "500px", marginInline: "auto" }}>
          Your payment was authorized successfully. We have received your order details and are prepping your clothing parcel for express delivery!
        </p>

        {/* Order Info Cards */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "20px",
          marginBottom: "36px",
          textAlign: "left"
        }}>
          <div style={{ padding: "20px", borderRadius: "var(--radius-md)", backgroundColor: "var(--bg-secondary)", border: "1px solid var(--border-color)" }}>
            <div style={{ display: "flex", gap: "10px", alignItems: "center", color: "var(--text-secondary)", fontSize: "13px", fontWeight: 600, marginBottom: "8px" }}>
              <Package size={16} /> Order Reference
            </div>
            <p style={{ fontWeight: 800, fontSize: "16px", color: "var(--text-primary)" }}>{order.id}</p>
          </div>
          
          <div style={{ padding: "20px", borderRadius: "var(--radius-md)", backgroundColor: "var(--bg-secondary)", border: "1px solid var(--border-color)" }}>
            <div style={{ display: "flex", gap: "10px", alignItems: "center", color: "var(--text-secondary)", fontSize: "13px", fontWeight: 600, marginBottom: "8px" }}>
              <Calendar size={16} /> Est. Delivery Date
            </div>
            <p style={{ fontWeight: 800, fontSize: "16px", color: "var(--text-primary)" }}>{order.estimatedDelivery}</p>
          </div>
        </div>

        {/* Short Order summary lists */}
        <div style={{
          textAlign: "left",
          border: "1px solid var(--border-color)",
          borderRadius: "var(--radius-md)",
          padding: "24px",
          marginBottom: "40px"
        }}>
          <h4 style={{ fontSize: "15px", fontWeight: 700, marginBottom: "16px" }}>Delivery Destination</h4>
          <p style={{ fontSize: "14px", color: "var(--text-secondary)", lineHeight: "1.5" }}>
            <strong>{order.customerName}</strong><br />
            {order.address}<br />
            {order.city}, {order.postalCode}<br />
            Phone: {order.phone}
          </p>
        </div>

        {/* Actions Controls */}
        <div style={{ display: "flex", flexWrap: "wrap", gap: "16px", justifyContent: "center" }}>
          <Link to={`/order-tracking/${order.id}`} className="btn btn-primary" style={{ padding: "12px 28px" }}>
            Track Delivery Timeline <ArrowRight size={18} />
          </Link>
          
          <Link to="/" className="btn btn-secondary" style={{ padding: "12px 28px" }}>
            <Home size={16} /> Continue Shopping
          </Link>
        </div>
      </div>
    </div>
  );
};
