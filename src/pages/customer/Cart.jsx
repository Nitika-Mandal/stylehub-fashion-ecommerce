import React from "react";
import { Link } from "react-router-dom";
import { Trash2, ShoppingBag, ArrowRight, Minus, Plus } from "lucide-react";
import { useCart } from "../../context/CartContext";

export const Cart = () => {
  const { 
    cartItems, 
    updateQuantity, 
    removeFromCart, 
    cartSubtotal, 
    shippingCost, 
    taxCost, 
    cartTotal 
  } = useCart();

  return (
    <div className="container" style={{ padding: "40px 24px 80px" }}>
      <style>{`
        .cart-wrapper { display: flex; gap: 40px; align-items: start; }
        .cart-items-list { flex-grow: 1; }
        .cart-summary-card { width: 380px; flex-shrink: 0; }
        @media (max-width: 1024px) {
          .cart-wrapper { flex-direction: column !important; }
          .cart-summary-card { width: 100% !important; }
        }
      `}</style>

      <h1 style={{ fontSize: "36px", fontWeight: 800, marginBottom: "40px" }}>Shopping Cart</h1>

      {cartItems.length === 0 ? (
        <div style={{
          textAlign: "center",
          padding: "80px 24px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "20px",
          border: "1px dashed var(--border-color)",
          borderRadius: "var(--radius-lg)"
        }}>
          <ShoppingBag size={64} style={{ color: "var(--text-muted)", opacity: 0.8 }} />
          <div>
            <h3 style={{ fontSize: "22px", fontWeight: 700, marginBottom: "8px" }}>Your Cart is Empty</h3>
            <p style={{ color: "var(--text-secondary)", maxWidth: "450px", margin: "0 auto" }}>
              Looks like you haven't added any clothing pieces to your shopping cart yet. Start browsing our seasonal catalog now!
            </p>
          </div>
          <Link to="/shop" className="btn btn-primary" style={{ padding: "12px 32px" }}>
            Explore Shop Catalog
          </Link>
        </div>
      ) : (
        <div className="cart-wrapper">
          {/* Left Panel - Items List */}
          <div className="cart-items-list" style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
            {cartItems.map((item) => (
              <div 
                key={`${item.id}-${item.selectedSize}-${item.selectedColor}`}
                style={{
                  display: "flex",
                  gap: "24px",
                  padding: "24px",
                  borderRadius: "var(--radius-lg)",
                  border: "1px solid var(--border-color)",
                  backgroundColor: "var(--card-bg)"
                }}
              >
                {/* Product Thumbnail */}
                <img 
                  src={item.image} 
                  alt={item.name} 
                  style={{
                    width: "100px",
                    height: "130px",
                    objectFit: "cover",
                    borderRadius: "var(--radius-md)"
                  }} 
                />

                {/* Core Info */}
                <div style={{ flex: 1, display: "flex", flexDirection: "column" }}>
                  <span style={{ fontSize: "11px", fontWeight: 700, color: "var(--text-muted)", textTransform: "uppercase" }}>
                    {item.brand}
                  </span>
                  <Link to={`/product/${item.id}`} style={{ display: "block" }}>
                    <h3 style={{ fontSize: "18px", fontWeight: 700, margin: "4px 0 8px", color: "var(--text-primary)" }}>
                      {item.name}
                    </h3>
                  </Link>

                  {/* Size & Color info */}
                  <div style={{ display: "flex", flexWrap: "wrap", gap: "16px", marginBottom: "16px", fontSize: "13px" }}>
                    <p style={{ color: "var(--text-secondary)" }}>
                      Size: <span style={{ fontWeight: 700, color: "var(--text-primary)" }}>{item.selectedSize}</span>
                    </p>
                    <p style={{ color: "var(--text-secondary)", display: "flex", alignItems: "center", gap: "6px" }}>
                      Color: 
                      <span style={{
                        display: "inline-block",
                        width: "12px",
                        height: "12px",
                        borderRadius: "50%",
                        backgroundColor: item.selectedColor,
                        border: "1px solid var(--border-color)"
                      }} />
                    </p>
                  </div>

                  {/* Adjuster controls */}
                  <div style={{ display: "flex", alignItems: "center", gap: "20px", marginTop: "auto" }}>
                    <div style={{ display: "flex", alignItems: "center", border: "1px solid var(--border-color)", borderRadius: "var(--radius-sm)" }}>
                      <button 
                        onClick={() => updateQuantity(item.id, item.selectedSize, item.selectedColor, item.quantity - 1)}
                        style={{ padding: "6px 12px", backgroundColor: "var(--bg-secondary)", fontWeight: 700 }}
                      >
                        <Minus size={12} />
                      </button>
                      <span style={{ padding: "0 14px", fontWeight: 700, fontSize: "14px" }}>{item.quantity}</span>
                      <button 
                        onClick={() => updateQuantity(item.id, item.selectedSize, item.selectedColor, item.quantity + 1)}
                        style={{ padding: "6px 12px", backgroundColor: "var(--bg-secondary)", fontWeight: 700 }}
                      >
                        <Plus size={12} />
                      </button>
                    </div>

                    <button 
                      onClick={() => removeFromCart(item.id, item.selectedSize, item.selectedColor)}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "6px",
                        fontSize: "13px",
                        color: "var(--danger)",
                        fontWeight: 600
                      }}
                    >
                      <Trash2 size={15} /> Remove
                    </button>
                  </div>
                </div>

                {/* Price Summary */}
                <div style={{ textAlign: "right", minWidth: "100px" }}>
                  <p style={{ fontWeight: 800, fontSize: "18px", color: "var(--text-primary)" }}>
                    Rs. {(item.price * item.quantity).toLocaleString()}
                  </p>
                  <p style={{ fontSize: "12px", color: "var(--text-muted)", marginTop: "4px" }}>
                    Rs. {item.price.toLocaleString()} each
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Right Panel - Summary Card */}
          <aside 
            className="cart-summary-card"
            style={{
              padding: "32px",
              borderRadius: "var(--radius-lg)",
              border: "1px solid var(--border-color)",
              backgroundColor: "var(--bg-secondary)"
            }}
          >
            <h3 style={{ fontSize: "20px", fontWeight: 800, marginBottom: "24px" }}>Order Summary</h3>

            {/* Calculations Breakdown */}
            <div style={{ display: "flex", flexDirection: "column", gap: "16px", marginBottom: "24px", borderBottom: "1px solid var(--border-color)", paddingBottom: "24px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: "14px" }}>
                <span style={{ color: "var(--text-secondary)", fontWeight: 500 }}>Subtotal</span>
                <span style={{ fontWeight: 700, color: "var(--text-primary)" }}>Rs. {cartSubtotal.toLocaleString()}</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: "14px" }}>
                <span style={{ color: "var(--text-secondary)", fontWeight: 500 }}>Est. Shipping</span>
                <span style={{ fontWeight: 700, color: "var(--text-primary)" }}>
                  {shippingCost === 0 ? "FREE" : `Rs. ${shippingCost.toLocaleString()}`}
                </span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: "14px" }}>
                <span style={{ color: "var(--text-secondary)", fontWeight: 500 }}>Sales Tax (8%)</span>
                <span style={{ fontWeight: 700, color: "var(--text-primary)" }}>Rs. {taxCost.toLocaleString()}</span>
              </div>
            </div>

            {/* Grand Total */}
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: "32px" }}>
              <span style={{ fontWeight: 800, fontSize: "16px" }}>Total Amount</span>
              <span style={{ fontWeight: 800, fontSize: "24px", color: "var(--text-primary)" }}>
                Rs. {cartTotal.toLocaleString()}
              </span>
            </div>

            {/* Proceed to checkout button */}
            <Link 
              to="/checkout" 
              className="btn btn-primary"
              style={{ width: "100%", justifyContent: "center", padding: "14px" }}
            >
              Proceed to Checkout <ArrowRight size={18} />
            </Link>
            
            {/* Free shipping criteria hint */}
            {cartSubtotal < 10000 && (
              <p style={{
                fontSize: "12px",
                color: "var(--accent-color)",
                textAlign: "center",
                fontWeight: 600,
                marginTop: "16px"
              }}>
                Add Rs. {(10000 - cartSubtotal).toLocaleString()} more to qualify for FREE shipping!
              </p>
            )}
          </aside>
        </div>
      )}
    </div>
  );
};
