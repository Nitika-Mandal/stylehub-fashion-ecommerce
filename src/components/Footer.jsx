import React from "react";
import { Link } from "react-router-dom";
import { Share2, Globe, Send, Mail, Phone, MapPin } from "lucide-react";

export const Footer = () => {
  return (
    <footer style={{
      backgroundColor: "var(--bg-secondary)",
      borderTop: "1px solid var(--border-color)",
      padding: "64px 0 24px",
      marginTop: "auto"
    }}>
      <div className="container">
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
          gap: "40px",
          marginBottom: "48px"
        }}>
          {/* Brand Info */}
          <div>
            <h3 style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: "24px",
              fontWeight: 800,
              letterSpacing: "-0.5px",
              marginBottom: "16px"
            }}>
              Style<span style={{ color: "var(--accent-color)" }}>Hub</span>
            </h3>
            <p style={{
              color: "var(--text-secondary)",
              marginBottom: "24px",
              maxWidth: "300px"
            }}>
              Discover premium styles curated for your everyday lifestyle. Experience fashion engineered for the modern trendsetter.
            </p>
            <div style={{ display: "flex", gap: "16px" }}>
              <a href="#" className="btn-icon" style={{ width: "36px", height: "36px" }} title="Social Share"><Share2 size={18} /></a>
              <a href="#" className="btn-icon" style={{ width: "36px", height: "36px" }} title="Website"><Globe size={18} /></a>
              <a href="#" className="btn-icon" style={{ width: "36px", height: "36px" }} title="Newsletter Channel"><Send size={18} /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 style={{ marginBottom: "20px", fontSize: "16px" }}>Shop Categories</h4>
            <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "12px" }}>
              <li>
                <Link to="/shop?category=Men's Wear" style={{ color: "var(--text-secondary)" }} className="hover-link">
                  Men's Collection
                </Link>
              </li>
              <li>
                <Link to="/shop?category=Women's Wear" style={{ color: "var(--text-secondary)" }} className="hover-link">
                  Women's Collection
                </Link>
              </li>
              <li>
                <Link to="/shop?category=Kids Wear" style={{ color: "var(--text-secondary)" }} className="hover-link">
                  Kids' Collection
                </Link>
              </li>
              <li>
                <Link to="/shop?category=Accessories" style={{ color: "var(--text-secondary)" }} className="hover-link">
                  Designer Accessories
                </Link>
              </li>
            </ul>
          </div>

          {/* Company Links */}
          <div>
            <h4 style={{ marginBottom: "20px", fontSize: "16px" }}>Company</h4>
            <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "12px" }}>
              <li><Link to="/" style={{ color: "var(--text-secondary)" }}>Home Page</Link></li>
              <li><Link to="/shop" style={{ color: "var(--text-secondary)" }}>Browse Catalog</Link></li>
              <li><Link to="/contact" style={{ color: "var(--text-secondary)" }}>Contact Us & FAQs</Link></li>
              <li><Link to="/profile" style={{ color: "var(--text-secondary)" }}>My Profile</Link></li>
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h4 style={{ marginBottom: "20px", fontSize: "16px" }}>Store Information</h4>
            <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "16px" }}>
              <li style={{ display: "flex", gap: "12px", alignItems: "flex-start", color: "var(--text-secondary)" }}>
                <MapPin size={20} style={{ color: "var(--accent-color)", flexShrink: 0 }} />
                <span>Durbar Marg, Kathmandu, Nepal</span>
              </li>
              <li style={{ display: "flex", gap: "12px", alignItems: "center", color: "var(--text-secondary)" }}>
                <Phone size={18} style={{ color: "var(--accent-color)", flexShrink: 0 }} />
                <span>+977 1-4220000</span>
              </li>
              <li style={{ display: "flex", gap: "12px", alignItems: "center", color: "var(--text-secondary)" }}>
                <Mail size={18} style={{ color: "var(--accent-color)", flexShrink: 0 }} />
                <span>support@stylehub.com</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div style={{
          borderTop: "1px solid var(--border-color)",
          paddingTop: "24px",
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "space-between",
          alignItems: "center",
          gap: "16px",
          color: "var(--text-secondary)",
          fontSize: "14px"
        }}>
          <p>© {new Date().getFullYear()} StyleHub Inc. All rights reserved.</p>
          <div style={{ display: "flex", gap: "24px" }}>
            <a href="#" style={{ color: "var(--text-secondary)" }}>Privacy Policy</a>
            <a href="#" style={{ color: "var(--text-secondary)" }}>Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
