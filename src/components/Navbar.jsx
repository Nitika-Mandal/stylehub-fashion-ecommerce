import React, { useState, useEffect, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import { 
  ShoppingBag, Heart, User, Sun, Moon, Search, LogOut, Menu, X, Plus, Minus, Settings
} from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";
import { mockProducts } from "../data/products";

export const Navbar = () => {
  const { user, logout } = useAuth();
  const { cartItems, totalItemsCount, updateQuantity, removeFromCart, cartTotal } = useCart();
  const { wishlistItems } = useWishlist();
  
  const [darkMode, setDarkMode] = useState(() => {
    const savedTheme = localStorage.getItem("stylehub_theme");
    return savedTheme === "dark" || 
      (!savedTheme && window.matchMedia("(prefers-color-scheme: dark)").matches);
  });

  const [searchQuery, setSearchQuery] = useState("");
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [suggestions, setSuggestions] = useState([]);
  const [showCartDrawer, setShowCartDrawer] = useState(false);
  const [showProfileDropdown, setShowProfileDropdown] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const searchRef = useRef(null);
  const profileRef = useRef(null);
  const cartDrawerRef = useRef(null);
  const navigate = useNavigate();

  // Dark Mode side effects
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("stylehub_theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("stylehub_theme", "light");
    }
  }, [darkMode]);

  // Handle Search Suggestions
  useEffect(() => {
    if (searchQuery.trim().length > 0) {
      const query = searchQuery.toLowerCase();
      const filtered = mockProducts
        .filter(p => p.name.toLowerCase().includes(query) || p.brand.toLowerCase().includes(query))
        .slice(0, 5);
      setSuggestions(filtered);
      setShowSuggestions(true);
    } else {
      setSuggestions([]);
      setShowSuggestions(false);
    }
  }, [searchQuery]);

  // Click outside listener for drawers & dropdowns
  useEffect(() => {
    const handleOutsideClick = (e) => {
      if (searchRef.current && !searchRef.current.contains(e.target)) {
        setShowSuggestions(false);
      }
      if (profileRef.current && !profileRef.current.contains(e.target)) {
        setShowProfileDropdown(false);
      }
    };
    document.addEventListener("mousedown", handleOutsideClick);
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, []);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/shop?search=${encodeURIComponent(searchQuery.trim())}`);
      setShowSuggestions(false);
      setMobileMenuOpen(false);
    }
  };

  const handleSuggestionClick = (productId) => {
    navigate(`/product/${productId}`);
    setSearchQuery("");
    setShowSuggestions(false);
    setMobileMenuOpen(false);
  };

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <>
      <header style={{
        position: "sticky",
        top: 0,
        zIndex: 100,
        height: "var(--header-height)",
        borderBottom: "1px solid var(--border-color)",
        backgroundColor: "rgba(var(--card-bg-rgb), 0.8)",
        backdropFilter: "blur(12px)",
        WebkitBackdropFilter: "blur(12px)",
        transition: "background-color var(--transition-normal), border var(--transition-normal)"
      }}>
        <div className="container" style={{
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          position: "relative"
        }}>
          {/* Mobile Hamburguer */}
          <button 
            className="btn-icon" 
            style={{ display: "none", border: "none", cursor: "pointer" }}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            id="mobile-menu-toggle"
            aria-label="Toggle Navigation"
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
          
          <style>{`
            @media (max-width: 1024px) {
              #mobile-menu-toggle { display: inline-flex !important; }
              #desktop-nav { display: none !important; }
              #desktop-search { display: none !important; }
            }
            .hover-link:hover { color: var(--accent-color) !important; }
          `}</style>

          {/* Logo */}
          <Link to="/" style={{ display: "flex", alignItems: "center" }}>
            <span style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: "26px",
              fontWeight: 800,
              letterSpacing: "-0.5px",
              color: "var(--text-primary)"
            }}>
              Style<span style={{ color: "var(--accent-color)" }}>Hub</span>
            </span>
          </Link>

          {/* Desktop Nav Links */}
          <nav id="desktop-nav" style={{ display: "flex", gap: "32px", fontWeight: 500 }}>
            <Link to="/" className="hover-link" style={{ color: "var(--text-primary)" }}>Home</Link>
            <Link to="/shop" className="hover-link" style={{ color: "var(--text-primary)" }}>Shop</Link>
            <Link to="/contact" className="hover-link" style={{ color: "var(--text-primary)" }}>Contact</Link>

          </nav>

          {/* Search Box */}
          <div id="desktop-search" ref={searchRef} style={{ position: "relative", width: "300px" }}>
            <form onSubmit={handleSearchSubmit} style={{ display: "flex", alignItems: "center", position: "relative" }}>
              <input
                type="text"
                placeholder="Search collection..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                style={{
                  width: "100%",
                  padding: "10px 16px 10px 40px",
                  borderRadius: "var(--radius-full)",
                  backgroundColor: "var(--bg-secondary)",
                  border: "1px solid var(--border-color)",
                  color: "var(--text-primary)",
                  fontSize: "14px",
                  transition: "all var(--transition-fast)"
                }}
                onFocus={() => searchQuery.trim() && setShowSuggestions(true)}
              />
              <Search size={18} style={{
                position: "absolute",
                left: "14px",
                color: "var(--text-muted)",
                pointerEvents: "none"
              }} />
            </form>
            
            {/* Search Suggestions */}
            {showSuggestions && suggestions.length > 0 && (
              <div className="glass" style={{
                position: "absolute",
                top: "100%",
                left: 0,
                right: 0,
                marginTop: "8px",
                borderRadius: "var(--radius-md)",
                boxShadow: "var(--shadow-lg)",
                backgroundColor: "var(--card-bg)",
                overflow: "hidden",
                zIndex: 110
              }}>
                {suggestions.map((product) => (
                  <div 
                    key={product.id}
                    onClick={() => handleSuggestionClick(product.id)}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "12px",
                      padding: "12px 16px",
                      cursor: "pointer",
                      borderBottom: "1px solid var(--border-color)",
                      transition: "background var(--transition-fast)"
                    }}
                    onMouseEnter={(e) => e.currentTarget.style.backgroundColor = "var(--bg-secondary)"}
                    onMouseLeave={(e) => e.currentTarget.style.backgroundColor = "transparent"}
                  >
                    <img 
                      src={product.image} 
                      alt={product.name} 
                      style={{ width: "40px", height: "40px", objectFit: "cover", borderRadius: "var(--radius-sm)" }} 
                    />
                    <div style={{ flex: 1, overflow: "hidden" }}>
                      <p style={{ fontWeight: 600, fontSize: "14px", color: "var(--text-primary)", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                        {product.name}
                      </p>
                      <p style={{ fontSize: "11px", color: "var(--text-muted)" }}>{product.brand} • {product.category}</p>
                    </div>
                    <span style={{ fontWeight: 700, fontSize: "14px", color: "var(--accent-color)" }}>Rs. {product.price.toLocaleString()}</span>
                  </div>
                ))}
                <div 
                  onClick={handleSearchSubmit}
                  style={{
                    padding: "12px",
                    textAlign: "center",
                    fontSize: "13px",
                    fontWeight: 600,
                    cursor: "pointer",
                    color: "var(--text-secondary)",
                    backgroundColor: "var(--bg-secondary)"
                  }}
                >
                  View all results for "{searchQuery}"
                </div>
              </div>
            )}
          </div>

          {/* Action Icons */}
          <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            {/* Theme Toggle */}
            <button 
              className="btn-icon" 
              onClick={() => setDarkMode(!darkMode)}
              aria-label="Toggle Theme"
            >
              {darkMode ? <Sun size={20} /> : <Moon size={20} />}
            </button>


            {/* Cart Icon */}
            <button 
              className="btn-icon" 
              onClick={() => setShowCartDrawer(true)} 
              style={{ position: "relative" }}
              aria-label="Shopping Cart"
            >
              <ShoppingBag size={20} />
              {totalItemsCount > 0 && (
                <span style={{
                  position: "absolute",
                  top: "4px",
                  right: "4px",
                  backgroundColor: "var(--primary-color)",
                  color: "var(--bg-primary)",
                  border: "1.5px solid var(--bg-primary)",
                  fontSize: "10px",
                  fontWeight: 800,
                  width: "18px",
                  height: "18px",
                  borderRadius: "50%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center"
                }}>
                  {totalItemsCount}
                </span>
              )}
            </button>

            {/* Profile Dropdown */}
            <div ref={profileRef} style={{ position: "relative" }}>
              <button 
                className="btn-icon"
                onClick={() => setShowProfileDropdown(!showProfileDropdown)}
                aria-label="User Account"
              >
                <User size={20} />
              </button>
              
              {showProfileDropdown && (
                <div className="glass" style={{
                  position: "absolute",
                  top: "100%",
                  right: 0,
                  marginTop: "8px",
                  width: "220px",
                  borderRadius: "var(--radius-md)",
                  boxShadow: "var(--shadow-lg)",
                  backgroundColor: "var(--card-bg)",
                  overflow: "hidden",
                  zIndex: 110,
                  border: "1px solid var(--border-color)"
                }}>
                  {user ? (
                    <>
                      <div style={{ padding: "16px 20px", borderBottom: "1px solid var(--border-color)" }}>
                        <p style={{ fontWeight: 700, fontSize: "14px", color: "var(--text-primary)", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{user.name}</p>
                        <p style={{ fontSize: "11px", color: "var(--text-muted)", textTransform: "capitalize" }}>{user.role}</p>
                      </div>
                      
                      {user.role === "admin" ? (
                        <Link 
                          to="/admin/dashboard" 
                          onClick={() => setShowProfileDropdown(false)}
                          style={{ display: "flex", alignItems: "center", gap: "10px", padding: "12px 20px", fontSize: "14px", borderBottom: "1px solid var(--border-color)" }}
                          onMouseEnter={(e) => e.currentTarget.style.backgroundColor = "var(--bg-secondary)"}
                          onMouseLeave={(e) => e.currentTarget.style.backgroundColor = "transparent"}
                        >
                          <Settings size={16} /> Admin Dashboard
                        </Link>
                      ) : (
                        <Link 
                          to="/profile" 
                          onClick={() => setShowProfileDropdown(false)}
                          style={{ display: "flex", alignItems: "center", gap: "10px", padding: "12px 20px", fontSize: "14px", borderBottom: "1px solid var(--border-color)" }}
                          onMouseEnter={(e) => e.currentTarget.style.backgroundColor = "var(--bg-secondary)"}
                          onMouseLeave={(e) => e.currentTarget.style.backgroundColor = "transparent"}
                        >
                          <User size={16} /> View Profile
                        </Link>
                      )}
                      
                      <button 
                        onClick={handleLogout}
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: "10px",
                          width: "100%",
                          padding: "12px 20px",
                          fontSize: "14px",
                          textAlign: "left",
                          color: "var(--danger)"
                        }}
                        onMouseEnter={(e) => e.currentTarget.style.backgroundColor = "var(--danger-bg)"}
                        onMouseLeave={(e) => e.currentTarget.style.backgroundColor = "transparent"}
                      >
                        <LogOut size={16} /> Log Out
                      </button>
                    </>
                  ) : (
                    <>
                      <Link 
                        to="/login" 
                        onClick={() => setShowProfileDropdown(false)}
                        style={{ display: "block", padding: "12px 20px", fontSize: "14px", fontWeight: 600 }}
                        onMouseEnter={(e) => e.currentTarget.style.backgroundColor = "var(--bg-secondary)"}
                        onMouseLeave={(e) => e.currentTarget.style.backgroundColor = "transparent"}
                      >
                        Login
                      </Link>
                      <Link 
                        to="/register" 
                        onClick={() => setShowProfileDropdown(false)}
                        style={{ display: "block", padding: "12px 20px", fontSize: "14px", borderTop: "1px solid var(--border-color)" }}
                        onMouseEnter={(e) => e.currentTarget.style.backgroundColor = "var(--bg-secondary)"}
                        onMouseLeave={(e) => e.currentTarget.style.backgroundColor = "transparent"}
                      >
                        Register
                      </Link>
                    </>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div style={{
          position: "fixed",
          inset: 0,
          top: "var(--header-height)",
          backgroundColor: "var(--bg-primary)",
          zIndex: 99,
          padding: "24px",
          display: "flex",
          flexDirection: "column",
          gap: "24px"
        }}>
          {/* Mobile Search */}
          <form onSubmit={handleSearchSubmit} style={{ display: "flex", alignItems: "center", position: "relative" }}>
            <input
              type="text"
              placeholder="Search catalog..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{
                width: "100%",
                padding: "12px 16px 12px 44px",
                borderRadius: "var(--radius-md)",
                backgroundColor: "var(--bg-secondary)",
                border: "1px solid var(--border-color)",
                color: "var(--text-primary)"
              }}
            />
            <Search size={20} style={{ position: "absolute", left: "16px", color: "var(--text-muted)" }} />
          </form>

          {/* Navigation Links */}
          <div style={{ display: "flex", flexDirection: "column", gap: "20px", fontSize: "18px", fontWeight: 600 }}>
            <Link to="/" onClick={() => setMobileMenuOpen(false)}>Home</Link>
            <Link to="/shop" onClick={() => setMobileMenuOpen(false)}>Shop Collection</Link>
            <Link to="/contact" onClick={() => setMobileMenuOpen(false)}>Contact & FAQ</Link>

          </div>
        </div>
      )}

      {/* Slide-out Shopping Cart Drawer */}
      {showCartDrawer && (
        <div style={{
          position: "fixed",
          inset: 0,
          backgroundColor: "rgba(0, 0, 0, 0.5)",
          backdropFilter: "blur(4px)",
          zIndex: 200,
          display: "flex",
          justifyContent: "flex-end"
        }} onClick={() => setShowCartDrawer(false)}>
          <div 
            ref={cartDrawerRef}
            onClick={(e) => e.stopPropagation()}
            style={{
              width: "100%",
              maxWidth: "420px",
              height: "100%",
              backgroundColor: "var(--bg-primary)",
              boxShadow: "var(--shadow-xl)",
              display: "flex",
              flexDirection: "column",
              animation: "slide-left 0.3s cubic-bezier(0.16, 1, 0.3, 1) forwards"
            }}
          >
            <style>{`
              @keyframes slide-left {
                from { transform: translateX(100%); }
                to { transform: translateX(0); }
              }
            `}</style>
            
            {/* Drawer Header */}
            <div style={{
              padding: "24px",
              borderBottom: "1px solid var(--border-color)",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between"
            }}>
              <h3 style={{ fontSize: "20px", fontWeight: 700 }}>Your Shopping Cart</h3>
              <button 
                onClick={() => setShowCartDrawer(false)}
                className="btn-icon"
                style={{ width: "32px", height: "32px" }}
              >
                <X size={18} />
              </button>
            </div>

            {/* Drawer Body - Scrollable Items */}
            <div style={{ flex: 1, overflowY: "auto", padding: "24px" }}>
              {cartItems.length === 0 ? (
                <div style={{ height: "100%", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center", gap: "16px" }}>
                  <ShoppingBag size={48} style={{ color: "var(--text-muted)" }} />
                  <p style={{ fontWeight: 600, color: "var(--text-secondary)" }}>Your shopping cart is empty.</p>
                  <Link 
                    to="/shop" 
                    onClick={() => setShowCartDrawer(false)}
                    className="btn btn-primary btn-sm"
                  >
                    Start Shopping
                  </Link>
                </div>
              ) : (
                <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
                  {cartItems.map((item) => (
                    <div 
                      key={`${item.id}-${item.selectedSize}-${item.selectedColor}`}
                      style={{ display: "flex", gap: "16px", paddingBottom: "20px", borderBottom: "1px solid var(--border-color)" }}
                    >
                      <img 
                        src={item.image} 
                        alt={item.name} 
                        style={{ width: "70px", height: "90px", objectFit: "cover", borderRadius: "var(--radius-sm)" }} 
                      />
                      <div style={{ flex: 1 }}>
                        <p style={{ fontWeight: 700, fontSize: "14px", color: "var(--text-primary)" }}>{item.name}</p>
                        <p style={{ fontSize: "12px", color: "var(--text-muted)", marginBottom: "4px" }}>
                          Size: {item.selectedSize} • Color: 
                          <span style={{ 
                            display: "inline-block", 
                            width: "10px", 
                            height: "10px", 
                            borderRadius: "50%", 
                            backgroundColor: item.selectedColor,
                            marginLeft: "6px",
                            verticalAlign: "middle"
                          }}></span>
                        </p>
                        <div style={{ display: "flex", alignItems: "center", gap: "12px", marginTop: "8px" }}>
                          {/* Quantity Incrementor */}
                          <div style={{ display: "inline-flex", alignItems: "center", border: "1px solid var(--border-color)", borderRadius: "var(--radius-sm)", overflow: "hidden" }}>
                            <button 
                              onClick={() => updateQuantity(item.id, item.selectedSize, item.selectedColor, item.quantity - 1)}
                              style={{ padding: "4px 8px", backgroundColor: "var(--bg-secondary)" }}
                            >
                              <Minus size={12} />
                            </button>
                            <span style={{ padding: "4px 12px", fontSize: "12px", fontWeight: 700 }}>{item.quantity}</span>
                            <button 
                              onClick={() => updateQuantity(item.id, item.selectedSize, item.selectedColor, item.quantity + 1)}
                              style={{ padding: "4px 8px", backgroundColor: "var(--bg-secondary)" }}
                            >
                              <Plus size={12} />
                            </button>
                          </div>
                          
                          <button 
                            onClick={() => removeFromCart(item.id, item.selectedSize, item.selectedColor)}
                            style={{ fontSize: "12px", color: "var(--danger)", fontWeight: 500 }}
                          >
                            Remove
                          </button>
                        </div>
                      </div>
                      <div style={{ textAlign: "right" }}>
                        <p style={{ fontWeight: 700, fontSize: "14px" }}>Rs. {(item.price * item.quantity).toLocaleString()}</p>
                        <p style={{ fontSize: "11px", color: "var(--text-muted)" }}>Rs. {item.price.toLocaleString()} each</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Drawer Footer - Checkout Button */}
            {cartItems.length > 0 && (
              <div style={{
                padding: "24px",
                borderTop: "1px solid var(--border-color)",
                backgroundColor: "var(--bg-secondary)"
              }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "16px" }}>
                  <span style={{ fontWeight: 600, color: "var(--text-secondary)" }}>Subtotal</span>
                  <span style={{ fontWeight: 800, fontSize: "18px" }}>Rs. {cartTotal.toLocaleString()}</span>
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                  <Link 
                    to="/checkout" 
                    onClick={() => setShowCartDrawer(false)}
                    className="btn btn-primary"
                    style={{ width: "100%", textAlign: "center" }}
                  >
                    Proceed to Checkout
                  </Link>
                  <Link 
                    to="/cart" 
                    onClick={() => setShowCartDrawer(false)}
                    className="btn btn-secondary"
                    style={{ width: "100%", textAlign: "center" }}
                  >
                    View Shopping Cart
                  </Link>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
};
