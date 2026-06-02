import React, { useState } from "react";
import { X, Star, Heart, ShoppingBag } from "lucide-react";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";
import { useToast } from "../context/ToastContext";

export const QuickViewModal = ({ product, onClose }) => {
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();
  const { showToast } = useToast();

  const [selectedSize, setSelectedSize] = useState("");
  const [selectedColor, setSelectedColor] = useState("");
  const [quantity, setQuantity] = useState(1);

  if (!product) return null;

  const isLiked = isInWishlist(product.id);

  const handleAddToCart = () => {
    if (!selectedSize && product.sizes.length > 0 && product.sizes[0] !== "One Size") {
      showToast("Please select a size.", "error");
      return;
    }
    if (!selectedColor) {
      showToast("Please select a color.", "error");
      return;
    }

    // Default size for accessories
    const size = product.sizes.includes("One Size") ? "One Size" : selectedSize;

    addToCart(product, size, selectedColor, quantity);
    showToast(`${product.name} added to cart!`, "success");
    onClose();
  };

  const handleWishlistToggle = () => {
    toggleWishlist(product);
    if (isLiked) {
      showToast("Removed from wishlist", "info");
    } else {
      showToast("Added to wishlist!", "success");
    }
  };

  return (
    <div style={{
      position: "fixed",
      inset: 0,
      backgroundColor: "rgba(0, 0, 0, 0.6)",
      backdropFilter: "blur(6px)",
      zIndex: 500,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      padding: "16px"
    }} onClick={onClose}>
      <div 
        style={{
          width: "100%",
          maxWidth: "800px",
          maxHeight: "90vh",
          backgroundColor: "var(--bg-primary)",
          borderRadius: "var(--radius-lg)",
          boxShadow: "var(--shadow-xl)",
          display: "flex",
          flexDirection: "row",
          flexWrap: "wrap",
          overflow: "auto",
          position: "relative",
          animation: "scale-up 0.3s cubic-bezier(0.16, 1, 0.3, 1) forwards"
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <style>{`
          @keyframes scale-up {
            from { opacity: 0; transform: scale(0.95); }
            to { opacity: 1; transform: scale(1); }
          }
          @media (max-width: 600px) {
            .quickview-body { flex-direction: column !important; }
            .quickview-image-panel { width: 100% !important; height: 300px !important; }
            .quickview-details-panel { width: 100% !important; }
          }
        `}</style>

        {/* Close Button */}
        <button 
          onClick={onClose}
          className="btn-icon"
          style={{
            position: "absolute",
            top: "16px",
            right: "16px",
            zIndex: 10,
            width: "36px",
            height: "36px",
            backgroundColor: "var(--bg-secondary)"
          }}
          aria-label="Close Modal"
        >
          <X size={18} />
        </button>

        <div className="quickview-body" style={{ display: "flex", width: "100%" }}>
          {/* Image Panel */}
          <div className="quickview-image-panel" style={{ width: "45%", position: "relative", overflow: "hidden" }}>
            <img 
              src={product.image} 
              alt={product.name} 
              style={{ width: "100%", height: "100%", objectFit: "cover" }} 
            />
          </div>

          {/* Details Panel */}
          <div className="quickview-details-panel" style={{ width: "55%", padding: "40px 32px", display: "flex", flexDirection: "column" }}>
            <span style={{ textTransform: "uppercase", fontSize: "11px", color: "var(--text-muted)", letterSpacing: "1px", fontWeight: 700, marginBottom: "4px" }}>
              {product.brand}
            </span>
            <h3 style={{ fontSize: "24px", fontWeight: 800, marginBottom: "12px", color: "var(--text-primary)" }}>{product.name}</h3>

            {/* Ratings and Category */}
            <div style={{ display: "flex", alignItems: "center", gap: "16px", marginBottom: "16px" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "4px", fontSize: "14px", fontWeight: 600 }}>
                <Star size={16} fill="var(--accent-color)" color="var(--accent-color)" />
                <span>{product.rating}</span>
              </div>
              <span style={{ fontSize: "13px", color: "var(--text-secondary)" }}>•</span>
              <span className="badge badge-info" style={{ fontSize: "11px" }}>{product.category}</span>
            </div>

            {/* Price & Stock */}
            <div style={{ display: "flex", alignItems: "baseline", gap: "16px", marginBottom: "20px" }}>
              <span style={{ fontSize: "28px", fontWeight: 800, color: "var(--text-primary)" }}>Rs. {product.price.toLocaleString()}</span>
              <span className={`badge ${product.stock > 0 ? 'badge-success' : 'badge-danger'}`}>
                {product.stock > 0 ? `In Stock (${product.stock})` : 'Out of Stock'}
              </span>
            </div>

            {/* Description */}
            <p style={{ color: "var(--text-secondary)", fontSize: "14px", marginBottom: "24px" }}>
              {product.description}
            </p>

            {/* Sizes Selection */}
            {product.sizes.length > 0 && product.sizes[0] !== "One Size" && (
              <div style={{ marginBottom: "20px" }}>
                <p style={{ fontSize: "13px", fontWeight: 700, marginBottom: "8px", color: "var(--text-primary)" }}>Select Size:</p>
                <div style={{ display: "flex", gap: "8px" }}>
                  {product.sizes.map((size) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      style={{
                        padding: "8px 14px",
                        border: "1px solid",
                        borderColor: selectedSize === size ? "var(--primary-color)" : "var(--border-color)",
                        backgroundColor: selectedSize === size ? "var(--primary-color)" : "transparent",
                        color: selectedSize === size ? "var(--bg-primary)" : "var(--text-primary)",
                        fontWeight: 600,
                        fontSize: "12px",
                        borderRadius: "var(--radius-sm)",
                        transition: "all var(--transition-fast)"
                      }}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Colors Selection */}
            {product.colors.length > 0 && (
              <div style={{ marginBottom: "24px" }}>
                <p style={{ fontSize: "13px", fontWeight: 700, marginBottom: "8px", color: "var(--text-primary)" }}>Select Color:</p>
                <div style={{ display: "flex", gap: "12px" }}>
                  {product.colors.map((color, index) => (
                    <button
                      key={color}
                      onClick={() => setSelectedColor(color)}
                      style={{
                        width: "30px",
                        height: "30px",
                        borderRadius: "50%",
                        backgroundColor: color,
                        border: "2px solid",
                        borderColor: selectedColor === color ? "var(--primary-color)" : "transparent",
                        outline: selectedColor === color ? "2px solid var(--accent-color)" : "none",
                        transition: "transform var(--transition-fast)"
                      }}
                      title={product.colorNames ? product.colorNames[index] : color}
                    />
                  ))}
                </div>
              </div>
            )}

            {/* Quantity Selector & Checkout controls */}
            <div style={{ display: "flex", gap: "16px", marginTop: "auto" }}>
              {/* Incrementor */}
              {product.stock > 0 && (
                <div style={{ display: "flex", alignItems: "center", border: "1px solid var(--border-color)", borderRadius: "var(--radius-md)" }}>
                  <button 
                    onClick={() => setQuantity(prev => Math.max(1, prev - 1))}
                    style={{ padding: "12px 16px", fontWeight: 700 }}
                  >
                    -
                  </button>
                  <span style={{ padding: "0 8px", fontWeight: 700, minWidth: "20px", textAlign: "center" }}>{quantity}</span>
                  <button 
                    onClick={() => setQuantity(prev => Math.min(product.stock, prev + 1))}
                    style={{ padding: "12px 16px", fontWeight: 700 }}
                  >
                    +
                  </button>
                </div>
              )}

              {/* Add to Cart button */}
              <button 
                onClick={handleAddToCart}
                disabled={product.stock <= 0}
                className="btn btn-primary"
                style={{ flex: 1 }}
              >
                <ShoppingBag size={18} />
                Add to Cart
              </button>

              {/* Wishlist toggle */}
              <button 
                onClick={handleWishlistToggle}
                className="btn btn-secondary"
                style={{ color: isLiked ? "var(--danger)" : "var(--text-secondary)" }}
                aria-label="Add to Wishlist"
              >
                <Heart size={18} fill={isLiked ? "var(--danger)" : "none"} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
