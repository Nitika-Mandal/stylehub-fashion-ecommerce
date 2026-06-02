import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Heart, ShoppingCart, Trash2, ArrowRight } from "lucide-react";
import { useWishlist } from "../../context/WishlistContext";
import { useToast } from "../../context/ToastContext";
import { ProductCard } from "../../components/ProductCard";
import { QuickViewModal } from "../../components/QuickViewModal";

export const Wishlist = () => {
  const { wishlistItems, removeFromWishlist } = useWishlist();
  const { showToast } = useToast();
  const [quickViewProduct, setQuickViewProduct] = useState(null);

  const handleRemove = (e, productId) => {
    e.preventDefault();
    e.stopPropagation();
    removeFromWishlist(productId);
    showToast("Removed from wishlist", "info");
  };

  return (
    <div className="container" style={{ padding: "40px 24px 80px" }}>
      <h1 style={{ fontSize: "36px", fontWeight: 800, marginBottom: "40px" }}>My Wishlist</h1>

      {wishlistItems.length === 0 ? (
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
          <Heart size={64} style={{ color: "var(--text-muted)", opacity: 0.8 }} />
          <div>
            <h3 style={{ fontSize: "22px", fontWeight: 700, marginBottom: "8px" }}>Your Wishlist is Empty</h3>
            <p style={{ color: "var(--text-secondary)", maxWidth: "450px", margin: "0 auto" }}>
              Keep track of clothing pieces you love! Simply click the heart icon on any product to save them here.
            </p>
          </div>
          <Link to="/shop" className="btn btn-primary" style={{ padding: "12px 32px" }}>
            Browse Catalog
          </Link>
        </div>
      ) : (
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
          gap: "30px"
        }}>
          {wishlistItems.map((product) => (
            <div key={product.id} style={{ position: "relative" }}>
              <ProductCard 
                product={product} 
                onQuickView={(p) => setQuickViewProduct(p)} 
              />
              
              {/* Trash/Remove Button Overlay for quick cleanup */}
              <button 
                onClick={(e) => handleRemove(e, product.id)}
                style={{
                  position: "absolute",
                  top: "60px",
                  right: "12px",
                  width: "36px",
                  height: "36px",
                  borderRadius: "50%",
                  backgroundColor: "var(--card-bg)",
                  color: "var(--danger)",
                  boxShadow: "var(--shadow-sm)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  border: "none",
                  zIndex: 20
                }}
                title="Remove from Wishlist"
              >
                <Trash2 size={16} />
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Quick View Portal Modal */}
      {quickViewProduct && (
        <QuickViewModal 
          product={quickViewProduct} 
          onClose={() => setQuickViewProduct(null)} 
        />
      )}
    </div>
  );
};
