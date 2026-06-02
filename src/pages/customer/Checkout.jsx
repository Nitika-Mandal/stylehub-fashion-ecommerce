import React, { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { CreditCard, Truck, ShieldCheck, ArrowLeft, Loader2 } from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import { useCart } from "../../context/CartContext";
import { useOrders } from "../../context/OrderContext";
import { useToast } from "../../context/ToastContext";

export const Checkout = () => {
  const { user } = useAuth();
  const { cartItems, cartSubtotal, shippingCost, taxCost, cartTotal, clearCart } = useCart();
  const { createOrder } = useOrders();
  const { showToast } = useToast();
  const navigate = useNavigate();

  // Form fields
  const [formData, setFormData] = useState({
    fullName: user?.name || "",
    phone: user?.phone || "",
    email: user?.email || "",
    address: "",
    city: "",
    postalCode: ""
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [confettiActive, setConfettiActive] = useState(false);

  useEffect(() => {
    // If cart is empty, redirect back to Shop
    if (cartItems.length === 0 && !isSubmitting) {
      navigate("/shop");
    }
  }, [cartItems, navigate, isSubmitting]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleCheckoutSubmit = (e) => {
    e.preventDefault();

    if (cartItems.length === 0) {
      showToast("Your cart is empty.", "error");
      return;
    }

    setIsSubmitting(true);

    // Simulate payment authorization processing
    setTimeout(() => {
      // 1. Create order
      const order = createOrder(
        {
          id: user?.id || "guest",
          name: formData.fullName,
          email: formData.email,
          phone: formData.phone,
          address: formData.address,
          city: formData.city,
          postalCode: formData.postalCode
        },
        cartItems,
        cartSubtotal,
        shippingCost,
        taxCost,
        cartTotal
      );

      // 2. Reduce simulated product stocks
      // We can update mockProducts stock if we want, or since we are frontend only,
      // it's already recorded in the order.
      
      // 3. Clear cart
      clearCart();
      
      // 4. Trigger celebration confetti & notify
      showToast("Order placed successfully!", "success");
      setIsSubmitting(false);

      // Redirect to Order Success Page
      navigate("/order-success", { state: { order } });
    }, 1500);
  };

  return (
    <div className="container" style={{ padding: "40px 24px 80px" }}>
      <style>{`
        .checkout-wrapper { display: flex; gap: 40px; align-items: start; }
        .checkout-form-panel { flex-grow: 1; }
        .checkout-summary-panel { width: 420px; flex-shrink: 0; }
        .form-group { display: flex; flex-direction: column; gap: 6px; margin-bottom: 20px; }
        .form-row { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; }
        .form-input {
          padding: 12px 16px;
          border: 1px solid var(--border-color);
          border-radius: var(--radius-md);
          background-color: var(--bg-primary);
          color: var(--text-primary);
          font-size: 14px;
          transition: all var(--transition-fast);
        }
        .form-input:focus {
          border-color: var(--primary-color);
          box-shadow: 0 0 0 2px rgba(17, 24, 39, 0.05);
        }
        @media (max-width: 1024px) {
          .checkout-wrapper { flex-direction: column-reverse !important; }
          .checkout-summary-panel { width: 100% !important; }
        }
      `}</style>

      {/* Back button link */}
      <Link to="/cart" style={{ display: "inline-flex", alignItems: "center", gap: "8px", color: "var(--text-secondary)", fontWeight: 600, marginBottom: "32px" }}>
        <ArrowLeft size={16} /> Back to Cart
      </Link>

      <h1 style={{ fontSize: "36px", fontWeight: 800, marginBottom: "40px" }}>Secure Checkout</h1>

      <div className="checkout-wrapper">
        {/* Left Column - Shipping Form */}
        <form onSubmit={handleCheckoutSubmit} className="checkout-form-panel" style={{
          backgroundColor: "var(--card-bg)",
          border: "1px solid var(--border-color)",
          borderRadius: "var(--radius-lg)",
          padding: "40px"
        }}>
          <h3 style={{ fontSize: "20px", fontWeight: 800, marginBottom: "24px", display: "flex", gap: "10px", alignItems: "center" }}>
            <Truck size={20} style={{ color: "var(--accent-color)" }} /> Shipping Information
          </h3>

          <div className="form-group">
            <label style={{ fontSize: "13px", fontWeight: 700, color: "var(--text-secondary)" }}>Full Name</label>
            <input 
              type="text" 
              name="fullName"
              required 
              value={formData.fullName} 
              onChange={handleInputChange} 
              className="form-input" 
              placeholder="e.g. Aarav Sharma"
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label style={{ fontSize: "13px", fontWeight: 700, color: "var(--text-secondary)" }}>Email Address</label>
              <input 
                type="email" 
                name="email"
                required 
                value={formData.email} 
                onChange={handleInputChange} 
                className="form-input" 
                placeholder="e.g. aarav@gmail.com"
              />
            </div>
            <div className="form-group">
              <label style={{ fontSize: "13px", fontWeight: 700, color: "var(--text-secondary)" }}>Phone Number</label>
              <input 
                type="tel" 
                name="phone"
                required 
                value={formData.phone} 
                onChange={handleInputChange} 
                className="form-input" 
                placeholder="e.g. +977 9851012345"
              />
            </div>
          </div>

          <div className="form-group">
            <label style={{ fontSize: "13px", fontWeight: 700, color: "var(--text-secondary)" }}>Delivery Address</label>
            <input 
              type="text" 
              name="address"
              required 
              value={formData.address} 
              onChange={handleInputChange} 
              className="form-input" 
              placeholder="Street Address, Apartment, Suite"
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label style={{ fontSize: "13px", fontWeight: 700, color: "var(--text-secondary)" }}>City</label>
              <input 
                type="text" 
                name="city"
                required 
                value={formData.city} 
                onChange={handleInputChange} 
                className="form-input" 
                placeholder="e.g. Kathmandu"
              />
            </div>
            <div className="form-group">
              <label style={{ fontSize: "13px", fontWeight: 700, color: "var(--text-secondary)" }}>Postal / ZIP Code</label>
              <input 
                type="text" 
                name="postalCode"
                required 
                value={formData.postalCode} 
                onChange={handleInputChange} 
                className="form-input" 
                placeholder="e.g. 44600"
              />
            </div>
          </div>

          <h3 style={{ fontSize: "20px", fontWeight: 800, margin: "40px 0 24px", display: "flex", gap: "10px", alignItems: "center" }}>
            <CreditCard size={20} style={{ color: "var(--accent-color)" }} /> Simulated Payment (COD)
          </h3>
          
          <div style={{
            padding: "20px",
            backgroundColor: "var(--bg-secondary)",
            borderRadius: "var(--radius-md)",
            border: "1px solid var(--border-color)",
            color: "var(--text-secondary)",
            fontSize: "14px",
            lineHeight: "1.6",
            marginBottom: "32px"
          }}>
            <p style={{ fontWeight: 700, color: "var(--text-primary)", marginBottom: "4px" }}>Cash on Delivery (COD) Enabled</p>
            This demo environment simulates real-world shipping. You don't need to enter credit card details. The order will be immediately placed under <strong>"Processing"</strong> status, and you can transition its logistics inside the Admin dashboard.
          </div>

          <button 
            type="submit" 
            disabled={isSubmitting || cartItems.length === 0}
            className="btn btn-primary"
            style={{ width: "100%", justifyContent: "center", padding: "16px", fontSize: "15px" }}
          >
            {isSubmitting ? (
              <>
                <Loader2 className="animate-spin" size={18} /> Processing Order...
              </>
            ) : (
              `Authorize & Purchase (Rs. ${cartTotal.toLocaleString()})`
            )}
          </button>
        </form>

        {/* Right Column - Order Items summary */}
        <aside className="checkout-summary-panel" style={{
          backgroundColor: "var(--bg-secondary)",
          border: "1px solid var(--border-color)",
          borderRadius: "var(--radius-lg)",
          padding: "32px",
          position: "sticky",
          top: "100px"
        }}>
          <h3 style={{ fontSize: "20px", fontWeight: 800, marginBottom: "24px" }}>Order Details</h3>

          {/* Cart items thumb stack */}
          <div style={{ display: "flex", flexDirection: "column", gap: "16px", maxHeight: "240px", overflowY: "auto", marginBottom: "24px", borderBottom: "1px solid var(--border-color)", paddingBottom: "24px" }}>
            {cartItems.map((item) => (
              <div key={`${item.id}-${item.selectedSize}-${item.selectedColor}`} style={{ display: "flex", gap: "12px", alignItems: "center" }}>
                <img 
                  src={item.image} 
                  alt={item.name} 
                  style={{ width: "48px", height: "60px", objectFit: "cover", borderRadius: "var(--radius-sm)", flexShrink: 0 }} 
                />
                <div style={{ flex: 1, overflow: "hidden" }}>
                  <p style={{ fontWeight: 700, fontSize: "13px", color: "var(--text-primary)", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                    {item.name}
                  </p>
                  <p style={{ fontSize: "11px", color: "var(--text-muted)" }}>
                    Qty: {item.quantity} • Size: {item.selectedSize}
                  </p>
                </div>
                <span style={{ fontWeight: 700, fontSize: "14px", color: "var(--text-primary)" }}>
                  Rs. {(item.price * item.quantity).toLocaleString()}
                </span>
              </div>
            ))}
          </div>

          {/* Checkout pricing details */}
          <div style={{ display: "flex", flexDirection: "column", gap: "12px", marginBottom: "24px", borderBottom: "1px solid var(--border-color)", paddingBottom: "24px", fontSize: "14px" }}>
            <div style={{ display: "flex", justifyBetween: "space-between", justifyContent: "space-between" }}>
              <span style={{ color: "var(--text-secondary)" }}>Subtotal</span>
              <span style={{ fontWeight: 600 }}>Rs. {cartSubtotal.toLocaleString()}</span>
            </div>
            <div style={{ display: "flex", justifyBetween: "space-between", justifyContent: "space-between" }}>
              <span style={{ color: "var(--text-secondary)" }}>Shipping</span>
              <span style={{ fontWeight: 600 }}>{shippingCost === 0 ? "FREE" : `Rs. ${shippingCost.toLocaleString()}`}</span>
            </div>
            <div style={{ display: "flex", justifyBetween: "space-between", justifyContent: "space-between" }}>
              <span style={{ color: "var(--text-secondary)" }}>Tax (8%)</span>
              <span style={{ fontWeight: 600 }}>Rs. {taxCost.toLocaleString()}</span>
            </div>
          </div>

          <div style={{ display: "flex", justifyBetween: "space-between", justifyContent: "space-between", alignItems: "baseline", marginBottom: "24px" }}>
            <span style={{ fontWeight: 800, fontSize: "15px" }}>Grand Total</span>
            <span style={{ fontWeight: 800, fontSize: "22px", color: "var(--accent-color)" }}>Rs. {cartTotal.toLocaleString()}</span>
          </div>

          <div style={{ display: "flex", gap: "10px", alignItems: "center", fontSize: "12px", color: "var(--text-secondary)" }}>
            <ShieldCheck size={18} style={{ color: "var(--success)" }} />
            <span>Encrypted checkout. Your connection is fully private and secure.</span>
          </div>
        </aside>
      </div>
    </div>
  );
};
