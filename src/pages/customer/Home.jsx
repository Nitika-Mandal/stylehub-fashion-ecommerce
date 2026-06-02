import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Star, Quote, Mail, Sparkles, ShieldCheck, Truck, RefreshCw } from "lucide-react";
import { mockProducts } from "../../data/products";
import { ProductCard } from "../../components/ProductCard";
import { QuickViewModal } from "../../components/QuickViewModal";
import { useToast } from "../../context/ToastContext";

export const Home = () => {
  // =========================================================================
  // CUSTOMIZE HERO BANNER BACKGROUND IMAGE HERE:
  // You can change this online URL to any other image link, or use a local path
  // like "/my-hero.jpg" (just place your image file inside the "public/" folder).
  // =========================================================================
  const heroImage = "/hero.jpg";

  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [newArrivals, setNewArrivals] = useState([]);
  const [quickViewProduct, setQuickViewProduct] = useState(null);
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const { showToast } = useToast();

  useEffect(() => {
    // Get high rated products for featured
    const featured = mockProducts.filter((p) => p.rating >= 4.8).slice(0, 4);
    // Get last 4 products as new arrivals
    const arrivals = mockProducts.slice(-4);

    setFeaturedProducts(featured);
    setNewArrivals(arrivals);
  }, []);

  const handleNewsletterSubmit = (e) => {
    e.preventDefault();
    if (newsletterEmail.trim()) {
      showToast("Thank you for subscribing to our newsletter!", "success");
      setNewsletterEmail("");
    }
  };

  const categories = [
    { name: "Men's Wear", count: "120+ Products", image: "https://images.unsplash.com/photo-1490367532201-b9bc1dc483f6?q=80&w=400&auto=format&fit=crop", path: "/shop?category=Men's Wear" },
    { name: "Women's Wear", count: "250+ Products", image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=400&auto=format&fit=crop", path: "/shop?category=Women's Wear" },
    { name: "Kids Wear", count: "80+ Products", image: "https://images.unsplash.com/photo-1519457431-44ccd64a579b?q=80&w=400&auto=format&fit=crop", path: "/shop?category=Kids Wear" },
    { name: "Accessories", count: "90+ Products", image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?q=80&w=400&auto=format&fit=crop", path: "/shop?category=Accessories" }
  ];

  const reviews = [
    { name: "Aisha Sharma", role: "Verified Buyer", rating: 5, comment: "Absolutely fell in love with the cashmere turtleneck. It is incredibly soft and looks super premium! Fast shipping too.", date: "2 days ago" },
    { name: "Aarav Patel", role: "Style Enthusiast", rating: 5, comment: "The wool overcoat fits like a glove. The tailoring is clean and robust. StyleHub is now my go-to fashion store.", date: "1 week ago" },
    { name: "Priya Adhikari", role: "Repeat Customer", rating: 4, comment: "Beautiful floral tulle dress purchased for my daughter's birthday party. She looked like a princess. Very happy!", date: "2 weeks ago" }
  ];

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "80px", paddingBottom: "80px" }}>
      {/* Hero Banner Section */}
      <section style={{
        position: "relative",
        height: "650px",
        background: `linear-gradient(rgba(17, 24, 39, 0.55), rgba(17, 24, 39, 0.55)), url('${heroImage}') center/cover no-repeat`,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        color: "#ffffff"
      }}>
        <div className="container" style={{ position: "relative", zIndex: 2, display: "flex", justifyContent: "center" }}>
          <div style={{ maxWidth: "800px", textAlign: "center", display: "flex", flexDirection: "column", alignItems: "center" }}>
            <span style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
              backgroundColor: "var(--accent-color)",
              color: "#111827",
              fontSize: "12px",
              fontWeight: 800,
              padding: "6px 12px",
              borderRadius: "var(--radius-sm)",
              marginBottom: "24px",
              textTransform: "uppercase",
              letterSpacing: "1px"
            }}>
              <Sparkles size={14} /> New Season Arrivals
            </span>
            <h1 style={{
              color: "#ffffff",
              fontSize: "64px",
              lineHeight: "1.1",
              fontWeight: 800,
              marginBottom: "24px",
              fontFamily: "'Playfair Display', serif",
              letterSpacing: "-1.5px"
            }}>
              Redefine Your Everyday Style
            </h1>
            <p style={{
              fontSize: "18px",
              lineHeight: "1.6",
              marginBottom: "36px",
              opacity: 0.9,
              color: "#f3f4f6"
            }}>
              Explore our latest collection of meticulously crafted essentials and bold statements. Engineered for the modern trendsetter.
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "16px", justifyContent: "center" }}>
              <Link to="/shop" className="btn btn-accent" style={{ fontSize: "15px", padding: "14px 28px" }}>
                Shop Collection <ArrowRight size={18} />
              </Link>
              <Link to="/shop?category=Women's Wear" className="btn btn-secondary" style={{
                fontSize: "15px",
                padding: "14px 28px",
                backgroundColor: "rgba(255, 255, 255, 0.15)",
                color: "#ffffff",
                border: "1px solid rgba(255, 255, 255, 0.3)",
                backdropFilter: "blur(4px)"
              }}>
                Women's Outfits
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Selling points benefits bar */}
      <section className="container">
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: "30px",
          padding: "32px",
          borderRadius: "var(--radius-lg)",
          backgroundColor: "var(--bg-secondary)",
          border: "1px solid var(--border-color)"
        }}>
          <div style={{ display: "flex", gap: "16px", alignItems: "center" }}>
            <div className="btn-icon" style={{ backgroundColor: "var(--accent-color)", color: "#111827" }}><Truck size={20} /></div>
            <div>
              <h4 style={{ fontSize: "15px", fontWeight: 700 }}>Free Express Shipping</h4>
              <p style={{ fontSize: "12px", color: "var(--text-secondary)" }}>On all orders over Rs. 10,000</p>
            </div>
          </div>
          <div style={{ display: "flex", gap: "16px", alignItems: "center" }}>
            <div className="btn-icon" style={{ backgroundColor: "var(--accent-color)", color: "#111827" }}><RefreshCw size={20} /></div>
            <div>
              <h4 style={{ fontSize: "15px", fontWeight: 700 }}>30-Day Easy Returns</h4>
              <p style={{ fontSize: "12px", color: "var(--text-secondary)" }}>Hassle-free sizing exchanges</p>
            </div>
          </div>
          <div style={{ display: "flex", gap: "16px", alignItems: "center" }}>
            <div className="btn-icon" style={{ backgroundColor: "var(--accent-color)", color: "#111827" }}><ShieldCheck size={20} /></div>
            <div>
              <h4 style={{ fontSize: "15px", fontWeight: 700 }}>100% Secure Checkout</h4>
              <p style={{ fontSize: "12px", color: "var(--text-secondary)" }}>Advanced SSL encrypted payments</p>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Showcase */}
      <section className="container">
        <div style={{ textAlign: "center", marginBottom: "48px" }}>
          <h2 style={{ fontSize: "36px", fontWeight: 800, marginBottom: "12px" }}>Browse By Category</h2>
          <p style={{ color: "var(--text-secondary)", maxWidth: "500px", margin: "0 auto" }}>
            Uncover styles engineered for every mood, occasion, and season.
          </p>
        </div>

        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
          gap: "24px"
        }}>
          {categories.map((cat) => (
            <Link
              key={cat.name}
              to={cat.path}
              style={{
                position: "relative",
                height: "360px",
                borderRadius: "var(--radius-lg)",
                overflow: "hidden",
                display: "flex",
                alignItems: "flex-end",
                padding: "24px",
                color: "#ffffff"
              }}
              onMouseEnter={(e) => {
                const overlay = e.currentTarget.querySelector(".category-overlay");
                const img = e.currentTarget.querySelector(".category-img");
                if (overlay) overlay.style.background = "linear-gradient(to top, rgba(17, 24, 39, 0.9) 30%, rgba(17, 24, 39, 0.1))";
                if (img) img.style.transform = "scale(1.08)";
              }}
              onMouseLeave={(e) => {
                const overlay = e.currentTarget.querySelector(".category-overlay");
                const img = e.currentTarget.querySelector(".category-img");
                if (overlay) overlay.style.background = "linear-gradient(to top, rgba(17, 24, 39, 0.8) 20%, rgba(17, 24, 39, 0))";
                if (img) img.style.transform = "scale(1)";
              }}
            >
              {/* Category Image */}
              <img
                className="category-img"
                src={cat.image}
                alt={cat.name}
                style={{
                  position: "absolute",
                  inset: 0,
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  zIndex: 0,
                  transition: "transform var(--transition-slow)"
                }}
              />
              {/* Overlay */}
              <div
                className="category-overlay"
                style={{
                  position: "absolute",
                  inset: 0,
                  background: "linear-gradient(to top, rgba(17, 24, 39, 0.8) 20%, rgba(17, 24, 39, 0))",
                  zIndex: 1,
                  transition: "background var(--transition-normal)"
                }}
              />
              {/* Content info */}
              <div style={{ position: "relative", zIndex: 2 }}>
                <h3 style={{ color: "#ffffff", fontSize: "22px", fontWeight: 800, marginBottom: "4px" }}>{cat.name}</h3>
                <p style={{ fontSize: "13px", opacity: 0.85, fontWeight: 500, color: "var(--accent-color)", display: "flex", alignItems: "center", gap: "6px" }}>
                  {cat.count} <ArrowRight size={14} />
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="container">
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: "48px" }}>
          <div>
            <h2 style={{ fontSize: "36px", fontWeight: 800, marginBottom: "12px" }}>Featured Masterpieces</h2>
            <p style={{ color: "var(--text-secondary)" }}>Handpicked clothing items representing elite design.</p>
          </div>
          <Link to="/shop" className="btn btn-secondary" style={{ gap: "6px" }}>
            View Catalog <ArrowRight size={16} />
          </Link>
        </div>

        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
          gap: "30px"
        }}>
          {featuredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onQuickView={(p) => setQuickViewProduct(p)}
            />
          ))}
        </div>
      </section>

      {/* Seasonal Promo banner */}
      <section className="container">
        <div style={{
          display: "flex",
          flexWrap: "wrap",
          borderRadius: "var(--radius-lg)",
          overflow: "hidden",
          border: "1px solid var(--border-color)",
          backgroundColor: "var(--primary-color)"
        }}>
          <div style={{
            flex: "1 1 450px",
            padding: "64px 48px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            color: "#ffffff"
          }}>
            <span style={{ fontSize: "12px", fontWeight: 800, textTransform: "uppercase", color: "var(--accent-color)", marginBottom: "16px", letterSpacing: "1px" }}>
              Summer Exclusive Promo
            </span>
            <h2 style={{ color: "#ffffff", fontSize: "38px", fontWeight: 800, marginBottom: "16px" }}>
              Get 20% Off Your First Purchase
            </h2>
            <p style={{ color: "var(--text-muted)", fontSize: "15px", lineHeight: "1.6", marginBottom: "32px" }}>
              Join the StyleHub family! Subscribe to our newsletter to receive styled advice, early product launches, and exclusive member-only promo codes.
            </p>

            {/* Promo email submit */}
            <form onSubmit={handleNewsletterSubmit} style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
              <div style={{ position: "relative", flex: 1, minWidth: "260px" }}>
                <input
                  type="email"
                  placeholder="Enter your email address"
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  required
                  style={{
                    width: "100%",
                    padding: "14px 16px 14px 48px",
                    borderRadius: "var(--radius-md)",
                    backgroundColor: "rgba(255, 255, 255, 0.1)",
                    border: "1px solid rgba(255, 255, 255, 0.2)",
                    color: "#ffffff"
                  }}
                />
                <Mail size={18} style={{ position: "absolute", left: "16px", top: "16px", color: "var(--text-muted)" }} />
              </div>
              <button type="submit" className="btn btn-accent">
                Subscribe
              </button>
            </form>
          </div>

          <div style={{
            flex: "1 1 350px",
            height: "400px",
            background: "url('https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=800&auto=format&fit=crop') center/cover no-repeat"
          }}></div>
        </div>
      </section>

      {/* New Arrivals Section */}
      <section className="container">
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: "48px" }}>
          <div>
            <h2 style={{ fontSize: "36px", fontWeight: 800, marginBottom: "12px" }}>Newest Additions</h2>
            <p style={{ color: "var(--text-secondary)" }}>Be the first to browse our freshly arrived items.</p>
          </div>
          <Link to="/shop" className="btn btn-secondary" style={{ gap: "6px" }}>
            Browse All <ArrowRight size={16} />
          </Link>
        </div>

        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
          gap: "30px"
        }}>
          {newArrivals.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onQuickView={(p) => setQuickViewProduct(p)}
            />
          ))}
        </div>
      </section>

      {/* Customer Reviews Section */}
      <section className="container">
        <div style={{ textAlign: "center", marginBottom: "48px" }}>
          <h2 style={{ fontSize: "36px", fontWeight: 800, marginBottom: "12px" }}>What Our Customers Say</h2>
          <p style={{ color: "var(--text-secondary)", maxWidth: "500px", margin: "0 auto" }}>
            Unrivaled reviews from verified stylehub buyers worldwide.
          </p>
        </div>

        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
          gap: "30px"
        }}>
          {reviews.map((rev, index) => (
            <div
              key={index}
              style={{
                padding: "32px",
                borderRadius: "var(--radius-lg)",
                backgroundColor: "var(--card-bg)",
                border: "1px solid var(--border-color)",
                boxShadow: "var(--shadow-sm)",
                display: "flex",
                flexDirection: "column",
                gap: "16px",
                position: "relative"
              }}
            >
              <Quote size={40} style={{ color: "var(--accent-color)", opacity: 0.15, position: "absolute", right: "24px", top: "24px" }} />

              {/* Ratings */}
              <div style={{ display: "flex", gap: "4px" }}>
                {Array.from({ length: rev.rating }).map((_, i) => (
                  <Star key={i} size={16} fill="var(--accent-color)" color="var(--accent-color)" />
                ))}
              </div>

              {/* Comment */}
              <p style={{ color: "var(--text-secondary)", fontSize: "14px", fontStyle: "italic", lineHeight: "1.6" }}>
                "{rev.comment}"
              </p>

              {/* Reviewer Details */}
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderTop: "1px solid var(--border-color)", paddingTop: "16px", marginTop: "auto" }}>
                <div>
                  <h4 style={{ fontSize: "14px", fontWeight: 700 }}>{rev.name}</h4>
                  <p style={{ fontSize: "11px", color: "var(--text-muted)" }}>{rev.role}</p>
                </div>
                <span style={{ fontSize: "11px", color: "var(--text-muted)" }}>{rev.date}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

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
