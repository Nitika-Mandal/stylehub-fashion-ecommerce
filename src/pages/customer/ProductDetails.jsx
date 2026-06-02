import React, { useState, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { Star, Heart, ShoppingBag, Truck, RefreshCw, ShieldAlert, ArrowLeft } from "lucide-react";
import { mockProducts } from "../../data/products";
import { useCart } from "../../context/CartContext";
import { useWishlist } from "../../context/WishlistContext";
import { useToast } from "../../context/ToastContext";
import { ProductCard } from "../../components/ProductCard";
import { QuickViewModal } from "../../components/QuickViewModal";

export const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();
  const { showToast } = useToast();

  const [product, setProduct] = useState(null);
  const [selectedSize, setSelectedSize] = useState("");
  const [selectedColor, setSelectedColor] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState("description");
  
  // Quick View support for related products
  const [quickViewProduct, setQuickViewProduct] = useState(null);
  const [relatedProducts, setRelatedProducts] = useState([]);

  useEffect(() => {
    // 1. Fetch current product
    const foundProduct = mockProducts.find((p) => p.id === id);
    if (!foundProduct) {
      // If product not found, let's redirect to shop page
      navigate("/shop");
      return;
    }
    
    setProduct(foundProduct);
    setSelectedSize("");
    setSelectedColor("");
    setQuantity(1);

    // 2. Fetch related products (same category, exclude current)
    const related = mockProducts
      .filter((p) => p.category === foundProduct.category && p.id !== foundProduct.id)
      .slice(0, 4);
    setRelatedProducts(related);
  }, [id, navigate]);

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

    const size = product.sizes.includes("One Size") ? "One Size" : selectedSize;
    addToCart(product, size, selectedColor, quantity);
    showToast(`${product.name} added to cart!`, "success");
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
    <div className="container" style={{ padding: "40px 24px 80px" }}>
      {/* Breadcrumbs */}
      <div style={{ display: "flex", gap: "10px", alignItems: "center", marginBottom: "40px", fontSize: "14px", fontWeight: 500, color: "var(--text-secondary)" }}>
        <Link to="/" style={{ color: "var(--text-muted)" }}>Home</Link>
        <span>/</span>
        <Link to="/shop" style={{ color: "var(--text-muted)" }}>Shop</Link>
        <span>/</span>
        <Link to={`/shop?category=${encodeURIComponent(product.category)}`} style={{ color: "var(--text-muted)" }}>{product.category}</Link>
        <span>/</span>
        <span style={{ color: "var(--text-primary)" }}>{product.name}</span>
      </div>

      {/* Main product presentation */}
      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(350px, 1fr))",
        gap: "60px",
        alignItems: "start",
        marginBottom: "80px"
      }}>
        {/* Left Column - Product Image */}
        <div style={{
          borderRadius: "var(--radius-lg)",
          overflow: "hidden",
          border: "1px solid var(--border-color)",
          aspectRatio: "3/4"
        }}>
          <img 
            src={product.image} 
            alt={product.name} 
            style={{ width: "100%", height: "100%", objectFit: "cover" }} 
          />
        </div>

        {/* Right Column - Product details & variables choices */}
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "8px" }}>
            <span style={{ textTransform: "uppercase", fontSize: "12px", color: "var(--text-muted)", letterSpacing: "1.5px", fontWeight: 700 }}>
              {product.brand}
            </span>
            <button 
              onClick={handleWishlistToggle}
              style={{
                width: "40px",
                height: "40px",
                borderRadius: "50%",
                backgroundColor: "var(--bg-secondary)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                border: "none",
                color: isLiked ? "var(--danger)" : "var(--text-muted)",
                transition: "all var(--transition-fast)"
              }}
              onMouseEnter={(e) => e.currentTarget.style.transform = "scale(1.1)"}
              onMouseLeave={(e) => e.currentTarget.style.transform = "scale(1)"}
              aria-label="Wishlist Item"
            >
              <Heart size={20} fill={isLiked ? "var(--danger)" : "none"} />
            </button>
          </div>

          <h1 style={{ fontSize: "36px", fontWeight: 800, margin: "0 0 12px", color: "var(--text-primary)" }}>{product.name}</h1>

          {/* Rating reviews and Category badge */}
          <div style={{ display: "flex", alignItems: "center", gap: "16px", marginBottom: "24px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "4px", fontSize: "14px", fontWeight: 600 }}>
              <Star size={16} fill="var(--accent-color)" color="var(--accent-color)" />
              <span>{product.rating}</span>
              <span style={{ color: "var(--text-muted)", fontWeight: 400 }}>({Math.floor(product.rating * 12)} verified reviews)</span>
            </div>
            <span style={{ fontSize: "13px", color: "var(--text-secondary)" }}>•</span>
            <span className="badge badge-info" style={{ fontSize: "11px" }}>{product.category}</span>
          </div>

          {/* Price & Stock info */}
          <div style={{ display: "flex", alignItems: "baseline", gap: "16px", marginBottom: "32px", borderBottom: "1px solid var(--border-color)", paddingBottom: "24px" }}>
            <span style={{ fontSize: "36px", fontWeight: 800, color: "var(--text-primary)" }}>Rs. {product.price.toLocaleString()}</span>
            <span className={`badge ${product.stock > 0 ? 'badge-success' : 'badge-danger'}`}>
              {product.stock > 0 ? `In Stock (${product.stock} units available)` : 'Out of Stock'}
            </span>
          </div>

          {/* Sizes options */}
          {product.sizes.length > 0 && product.sizes[0] !== "One Size" && (
            <div style={{ marginBottom: "24px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "10px" }}>
                <p style={{ fontSize: "14px", fontWeight: 700, color: "var(--text-primary)" }}>Select Size:</p>
                <a href="#" style={{ fontSize: "12px", color: "var(--accent-color)", fontWeight: 600 }}>Size Guide</a>
              </div>
              <div style={{ display: "flex", gap: "10px" }}>
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    style={{
                      width: "48px",
                      height: "48px",
                      border: "1.5px solid",
                      borderColor: selectedSize === size ? "var(--primary-color)" : "var(--border-color)",
                      backgroundColor: selectedSize === size ? "var(--primary-color)" : "transparent",
                      color: selectedSize === size ? "var(--bg-primary)" : "var(--text-primary)",
                      fontWeight: 700,
                      fontSize: "13px",
                      borderRadius: "var(--radius-md)",
                      transition: "all var(--transition-fast)"
                    }}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Colors options */}
          {product.colors.length > 0 && (
            <div style={{ marginBottom: "32px" }}>
              <p style={{ fontSize: "14px", fontWeight: 700, marginBottom: "10px", color: "var(--text-primary)" }}>Select Color:</p>
              <div style={{ display: "flex", gap: "12px" }}>
                {product.colors.map((color, index) => (
                  <button
                    key={color}
                    onClick={() => setSelectedColor(color)}
                    style={{
                      width: "36px",
                      height: "36px",
                      borderRadius: "50%",
                      backgroundColor: color,
                      border: "2px solid",
                      borderColor: selectedColor === color ? "var(--primary-color)" : "transparent",
                      outline: selectedColor === color ? "2.5px solid var(--accent-color)" : "none",
                      transition: "transform var(--transition-fast)"
                    }}
                    title={product.colorNames ? product.colorNames[index] : color}
                  />
                ))}
              </div>
            </div>
          )}

          {/* Quantity selector & Add Actions */}
          <div style={{ display: "flex", gap: "16px", marginBottom: "40px" }}>
            {/* Quantity Incrementor */}
            {product.stock > 0 && (
              <div style={{ display: "flex", alignItems: "center", border: "1.5px solid var(--border-color)", borderRadius: "var(--radius-md)" }}>
                <button 
                  onClick={() => setQuantity(prev => Math.max(1, prev - 1))}
                  style={{ padding: "14px 20px", fontWeight: 800, fontSize: "16px" }}
                >
                  -
                </button>
                <span style={{ padding: "0 10px", fontWeight: 800, minWidth: "24px", textAlign: "center" }}>{quantity}</span>
                <button 
                  onClick={() => setQuantity(prev => Math.min(product.stock, prev + 1))}
                  style={{ padding: "14px 20px", fontWeight: 800, fontSize: "16px" }}
                >
                  +
                </button>
              </div>
            )}

            <button 
              onClick={handleAddToCart}
              disabled={product.stock <= 0}
              className="btn btn-primary"
              style={{ flex: 1, padding: "16px" }}
            >
              <ShoppingBag size={20} /> Add to Cart
            </button>
          </div>

          {/* Delivery terms info boxes */}
          <div style={{
            display: "flex",
            flexDirection: "column",
            gap: "16px",
            padding: "24px",
            borderRadius: "var(--radius-md)",
            backgroundColor: "var(--bg-secondary)",
            border: "1px solid var(--border-color)"
          }}>
            <div style={{ display: "flex", gap: "12px", alignItems: "start" }}>
              <Truck size={20} style={{ color: "var(--accent-color)", flexShrink: 0 }} />
              <div>
                <h5 style={{ fontSize: "13px", fontWeight: 700 }}>Free Express Delivery</h5>
                <p style={{ fontSize: "12px", color: "var(--text-secondary)" }}>Free shipping for orders over Rs. 10,000. Dispatched within 24 hours.</p>
              </div>
            </div>
            <div style={{ display: "flex", gap: "12px", alignItems: "start" }}>
              <RefreshCw size={18} style={{ color: "var(--accent-color)", flexShrink: 0 }} />
              <div>
                <h5 style={{ fontSize: "13px", fontWeight: 700 }}>30-Day Easy Returns</h5>
                <p style={{ fontSize: "12px", color: "var(--text-secondary)" }}>Return items easily. Pre-printed return shipping labels included.</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Product tabs sections (Description, Size details, reviews) */}
      <section style={{ marginBottom: "80px" }}>
        <div style={{ display: "flex", borderBottom: "1px solid var(--border-color)", marginBottom: "32px" }}>
          <button 
            onClick={() => setActiveTab("description")}
            style={{
              padding: "16px 24px",
              fontWeight: 700,
              fontSize: "15px",
              color: activeTab === "description" ? "var(--text-primary)" : "var(--text-muted)",
              borderBottom: activeTab === "description" ? "2px solid var(--primary-color)" : "none"
            }}
          >
            Detailed Specifications
          </button>
          <button 
            onClick={() => setActiveTab("reviews")}
            style={{
              padding: "16px 24px",
              fontWeight: 700,
              fontSize: "15px",
              color: activeTab === "reviews" ? "var(--text-primary)" : "var(--text-muted)",
              borderBottom: activeTab === "reviews" ? "2px solid var(--primary-color)" : "none"
            }}
          >
            Customer Reviews ({Math.floor(product.rating * 12)})
          </button>
        </div>

        {activeTab === "description" ? (
          <div style={{ maxWidth: "800px", display: "flex", flexDirection: "column", gap: "20px" }}>
            <p style={{ color: "var(--text-secondary)", lineHeight: "1.8" }}>
              {product.description}
            </p>
            <p style={{ color: "var(--text-secondary)", lineHeight: "1.8" }}>
              Tailormade from premium eco-responsible fabrics, this {product.name.toLowerCase()} showcases the pinnacle of {product.brand} designer fashion. Fits true to size with double-needle reinforcement on load-bearing stitch points.
            </p>
            <h4 style={{ fontSize: "16px", fontWeight: 700, marginTop: "12px" }}>Fabric Composition & Care:</h4>
            <ul style={{ listStyle: "disc", paddingLeft: "20px", color: "var(--text-secondary)", fontSize: "14px", display: "flex", flexDirection: "column", gap: "8px" }}>
              <li>Premium 100% fine thread weave.</li>
              <li>Machine wash cold with like colors, gentle cycle.</li>
              <li>Do not bleach. Tumble dry on low heat setting.</li>
              <li>Cool iron if needed. Do not dry clean.</li>
            </ul>
          </div>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: "24px", maxWidth: "800px" }}>
            <div style={{ display: "flex", gap: "20px", alignItems: "center", padding: "24px", borderRadius: "var(--radius-md)", backgroundColor: "var(--bg-secondary)" }}>
              <h3 style={{ fontSize: "36px", fontWeight: 800 }}>{product.rating}</h3>
              <div>
                <div style={{ display: "flex", gap: "4px" }}>
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} size={18} fill={i < Math.floor(product.rating) ? "var(--accent-color)" : "none"} color="var(--accent-color)" />
                  ))}
                </div>
                <p style={{ fontSize: "13px", color: "var(--text-secondary)", marginTop: "4px" }}>98% of buyers recommend this product.</p>
              </div>
            </div>

            {/* Mocked reviews */}
            <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
              <div style={{ paddingBottom: "20px", borderBottom: "1px solid var(--border-color)" }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "8px" }}>
                  <h5 style={{ fontWeight: 700 }}>Alexander K.</h5>
                  <span style={{ fontSize: "11px", color: "var(--text-muted)" }}>1 day ago</span>
                </div>
                <div style={{ display: "flex", gap: "4px", marginBottom: "8px" }}>
                  {Array.from({ length: 5 }).map((_, i) => <Star key={i} size={12} fill="var(--accent-color)" color="var(--accent-color)" />)}
                </div>
                <p style={{ fontSize: "13px", color: "var(--text-secondary)" }}>Exactly as described. Fantastic color depth and fits perfectly. Will definitely order from {product.brand} again.</p>
              </div>
              
              <div style={{ paddingBottom: "20px", borderBottom: "1px solid var(--border-color)" }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "8px" }}>
                  <h5 style={{ fontWeight: 700 }}>Sophia L.</h5>
                  <span style={{ fontSize: "11px", color: "var(--text-muted)" }}>4 days ago</span>
                </div>
                <div style={{ display: "flex", gap: "4px", marginBottom: "8px" }}>
                  {Array.from({ length: 4 }).map((_, i) => <Star key={i} size={12} fill="var(--accent-color)" color="var(--accent-color)" />)}
                </div>
                <p style={{ fontSize: "13px", color: "var(--text-secondary)" }}>Great quality. Took 3 days to arrive. Only minor point is color is slightly darker than the picture online, but overall highly satisfied.</p>
              </div>
            </div>
          </div>
        )}
      </section>

      {/* Related Products Section */}
      {relatedProducts.length > 0 && (
        <section>
          <h2 style={{ fontSize: "28px", fontWeight: 800, marginBottom: "36px" }}>You May Also Like</h2>
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))",
            gap: "30px"
          }}>
            {relatedProducts.map((p) => (
              <ProductCard 
                key={p.id}
                product={p}
                onQuickView={(p) => setQuickViewProduct(p)}
              />
            ))}
          </div>
        </section>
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
