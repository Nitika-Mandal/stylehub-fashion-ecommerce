import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Lock, Mail, ArrowRight } from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import { useToast } from "../../context/ToastContext";

export const Login = () => {
  const { login } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);

    // minor latency for authentication feeling
    setTimeout(() => {
      const res = login(email.trim(), password);
      
      if (res.success) {
        showToast(`Welcome back, ${res.user.name}!`, "success");
        if (res.user.role === "admin") {
          navigate("/admin/dashboard");
        } else {
          navigate("/profile");
        }
      } else {
        showToast(res.message || "Invalid credentials.", "error");
        setLoading(false);
      }
    }, 800);
  };

  return (
    <div className="container" style={{ padding: "80px 24px", display: "flex", justifyContent: "center" }}>
      <div style={{
        width: "100%",
        maxWidth: "460px",
        backgroundColor: "var(--card-bg)",
        border: "1px solid var(--border-color)",
        borderRadius: "var(--radius-lg)",
        padding: "40px",
        boxShadow: "var(--shadow-xl)"
      }}>
        <div style={{ textAlign: "center", marginBottom: "32px" }}>
          <h1 style={{ fontSize: "28px", fontWeight: 800, margin: "0 0 8px" }}>Sign In</h1>
          <p style={{ color: "var(--text-secondary)", fontSize: "14px" }}>
            Access your StyleHub account to track orders and save pieces.
          </p>
        </div>

        <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          {/* Email field */}
          <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
            <label style={{ fontSize: "13px", fontWeight: 700, color: "var(--text-secondary)" }}>Email Address</label>
            <div style={{ position: "relative", display: "flex", alignItems: "center" }}>
              <input 
                type="email" 
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="e.g. customer@gmail.com"
                style={{
                  width: "100%",
                  padding: "12px 16px 12px 42px",
                  borderRadius: "var(--radius-md)",
                  border: "1px solid var(--border-color)",
                  backgroundColor: "var(--bg-primary)",
                  color: "var(--text-primary)"
                }}
              />
              <Mail size={16} style={{ position: "absolute", left: "14px", color: "var(--text-muted)" }} />
            </div>
          </div>

          {/* Password field */}
          <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <label style={{ fontSize: "13px", fontWeight: 700, color: "var(--text-secondary)" }}>Password</label>
              <a href="#" style={{ fontSize: "12px", color: "var(--accent-color)", fontWeight: 600 }}>Forgot?</a>
            </div>
            <div style={{ position: "relative", display: "flex", alignItems: "center" }}>
              <input 
                type="password" 
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter password"
                style={{
                  width: "100%",
                  padding: "12px 16px 12px 42px",
                  borderRadius: "var(--radius-md)",
                  border: "1px solid var(--border-color)",
                  backgroundColor: "var(--bg-primary)",
                  color: "var(--text-primary)"
                }}
              />
              <Lock size={16} style={{ position: "absolute", left: "14px", color: "var(--text-muted)" }} />
            </div>
          </div>

          <button 
            type="submit" 
            disabled={loading}
            className="btn btn-primary"
            style={{ width: "100%", justifyContent: "center", padding: "14px", marginTop: "10px" }}
          >
            {loading ? "Signing in..." : "Sign In"} <ArrowRight size={16} />
          </button>
        </form>

        <div style={{ textAlign: "center", marginTop: "24px", fontSize: "14px", color: "var(--text-secondary)" }}>
          Don't have an account?{" "}
          <Link to="/register" style={{ color: "var(--accent-color)", fontWeight: 700 }}>
            Register Now
          </Link>
        </div>
      </div>
    </div>
  );
};
