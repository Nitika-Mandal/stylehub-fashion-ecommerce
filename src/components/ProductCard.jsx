import React from "react";
import { Link } from "react-router-dom";
import { Heart, ShoppingCart, Star, Eye } from "lucide-react";
import { useWishlist } from "../context/WishlistContext";
import { useToast } from "../context/ToastContext";

export const ProductCard = ({ product, onQuickView }) => {
  const { toggleWishlist, isInWishlist } = useWishlist();
  const { showToast } = useToast();

  const isLiked = isInWishlist(product.id);

  const handleWishlistClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(product);
    if (isLiked) {
      showToast("Removed from wishlist", "info");
    } else {
      showToast("Added to wishlist!", "success");
    }
  };

  const handleQuickViewClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    onQuickView(product);
  };

  return (
    <div 
      className="card"
      style={{
        backgroundColor: "var(--card-bg)",
        border: "1px solid var(--border-color)",
        borderRadius: "var(--radius-md)",
        overflow: "hidden",
        position: "relative",
        display: "flex",
        flexDirection: "column",
        height: "100%",
        transition: "all var(--transition-normal)",
        boxShadow: "var(--shadow-sm)"
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = "translateY(-4px)";
        e.currentTarget.style.boxShadow = "var(--shadow-lg)";
        const actions = e.currentTarget.querySelector(".product-actions");
        if (actions) actions.style.opacity = 1;
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = "translateY(0)";
        e.currentTarget.style.boxShadow = "var(--shadow-sm)";
        const actions = e.currentTarget.querySelector(".product-actions");
        if (actions) actions.style.opacity = 0;
      }}
    >
      {/* Product Image Section */}
      <Link to={`/product/${product.id}`} style={{ display: "block", position: "relative", overflow: "hidden", aspectRatio: "3/4" }}>
        <img 
          src={product.image} 
          alt={product.name} 
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            transition: "transform var(--transition-slow)"
          }}
          onMouseEnter={(e) => e.currentTarget.style.transform = "scale(1.05)"}
          onMouseLeave={(e) => e.currentTarget.style.transform = "scale(1)"}
        />

        {/* Floating Category Badge */}
        <span style={{
          position: "absolute",
          top: "12px",
          left: "12px",
          backgroundColor: "rgba(17, 24, 39, 0.8)",
          backdropFilter: "blur(4px)",
          WebkitBackdropFilter: "blur(4px)",
          color: "#ffffff",
          fontSize: "11px",
          fontWeight: 600,
          padding: "4px 8px",
          borderRadius: "var(--radius-sm)"
        }}>
          {product.category}
        </span>

        {/* Hover Quick actions overlay */}
        <div 
          className="product-actions"
          style={{
            position: "absolute",
            inset: 0,
            backgroundColor: "rgba(0, 0, 0, 0.15)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "12px",
            opacity: 0,
            transition: "opacity var(--transition-fast)"
          }}
        >
          <button 
            onClick={handleQuickViewClick}
            className="btn-icon" 
            style={{ backgroundColor: "var(--bg-primary)", color: "var(--text-primary)", border: "none", boxShadow: "var(--shadow-md)" }}
            title="Quick View"
          >
            <Eye size={18} />
          </button>
          
          <button 
            onClick={handleQuickViewClick} // Redirects to choose size/color options
            className="btn-icon" 
            style={{ backgroundColor: "var(--bg-primary)", color: "var(--text-primary)", border: "none", boxShadow: "var(--shadow-md)" }}
            title="Choose Options"
          >
            <ShoppingCart size={18} />
          </button>
        </div>
      </Link>

      {/* Floating Wishlist Heart */}
      <button 
        onClick={handleWishlistClick}
        style={{
          position: "absolute",
          top: "12px",
          right: "12px",
          width: "36px",
          height: "36px",
          borderRadius: "50%",
          backgroundColor: "var(--card-bg)",
          boxShadow: "var(--shadow-sm)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          border: "none",
          zIndex: 10,
          color: isLiked ? "var(--danger)" : "var(--text-muted)",
          transition: "transform var(--transition-fast)"
        }}
        onMouseEnter={(e) => e.currentTarget.style.transform = "scale(1.1)"}
        onMouseLeave={(e) => e.currentTarget.style.transform = "scale(1)"}
        aria-label="Toggle Wishlist"
      >
        <Heart size={18} fill={isLiked ? "var(--danger)" : "none"} />
      </button>

      {/* Product Content Details */}
      <div style={{ padding: "16px", display: "flex", flexDirection: "column", flexGrow: 1 }}>
        <p style={{ fontSize: "12px", color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.5px", marginBottom: "4px" }}>
          {product.brand}
        </p>
        <Link to={`/product/${product.id}`}>
          <h4 style={{
            fontSize: "15px",
            fontWeight: 600,
            marginBottom: "8px",
            height: "40px",
            overflow: "hidden",
            display: "-webkit-box",
            WebkitLineClamp: 2,
            WebkitBoxOrient: "vertical"
          }}>
            {product.name}
          </h4>
        </Link>
        
        {/* Rating and Price row */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginTop: "auto" }}>
          <span style={{ fontWeight: 800, fontSize: "18px", color: "var(--text-primary)" }}>
            Rs. {product.price.toLocaleString()}
          </span>
          <div style={{ display: "flex", alignItems: "center", gap: "4px", fontSize: "13px", fontWeight: 600 }}>
            <Star size={14} fill="var(--accent-color)" color="var(--accent-color)" />
            <span>{product.rating}</span>
          </div>
        </div>
      </div>
    </div>
  );
};
