import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { User, Mail, Lock, Phone, ArrowRight } from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import { useToast } from "../../context/ToastContext";

export const Register = () => {
  const { register } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (password.length < 6) {
      showToast("Password must be at least 6 characters long.", "error");
      return;
    }

    if (password !== confirmPassword) {
      showToast("Passwords do not match.", "error");
      return;
    }

    setLoading(true);

    // minor latency for premium feel
    setTimeout(() => {
      // Alice is registered under pwd 'alice123' by default inside context preseed,
      // so new registrations will save in the active context state.
      const res = register(name.trim(), email.trim(), phone.trim(), password);

      if (res.success) {
        showToast("Registration successful! Account logged in.", "success");
        navigate("/profile");
      } else {
        showToast(res.message || "Registration failed.", "error");
        setLoading(false);
      }
    }, 800);
  };

  return (
    <div className="container" style={{ padding: "80px 24px", display: "flex", justifyContent: "center" }}>
      <div style={{
        width: "100%",
        maxWidth: "500px",
        backgroundColor: "var(--card-bg)",
        border: "1px solid var(--border-color)",
        borderRadius: "var(--radius-lg)",
        padding: "40px",
        boxShadow: "var(--shadow-xl)"
      }}>
        <div style={{ textAlign: "center", marginBottom: "32px" }}>
          <h1 style={{ fontSize: "28px", fontWeight: 800, margin: "0 0 8px" }}>Create Account</h1>
          <p style={{ color: "var(--text-secondary)", fontSize: "14px" }}>
            Join StyleHub today to experience premium fashion e-commerce.
          </p>
        </div>

        <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          {/* Full Name field */}
          <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
            <label style={{ fontSize: "13px", fontWeight: 700, color: "var(--text-secondary)" }}>Full Name</label>
            <div style={{ position: "relative", display: "flex", alignItems: "center" }}>
              <input 
                type="text" 
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Alice Smith"
                style={{
                  width: "100%",
                  padding: "12px 16px 12px 42px",
                  borderRadius: "var(--radius-md)",
                  border: "1px solid var(--border-color)",
                  backgroundColor: "var(--bg-primary)",
                  color: "var(--text-primary)"
                }}
              />
              <User size={16} style={{ position: "absolute", left: "14px", color: "var(--text-muted)" }} />
            </div>
          </div>

          {/* Email field */}
          <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
            <label style={{ fontSize: "13px", fontWeight: 700, color: "var(--text-secondary)" }}>Email Address</label>
            <div style={{ position: "relative", display: "flex", alignItems: "center" }}>
              <input 
                type="email" 
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="e.g. alice@example.com"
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

          {/* Phone field */}
          <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
            <label style={{ fontSize: "13px", fontWeight: 700, color: "var(--text-secondary)" }}>Phone Number</label>
            <div style={{ position: "relative", display: "flex", alignItems: "center" }}>
              <input 
                type="tel" 
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="e.g. +1 555-0199"
                style={{
                  width: "100%",
                  padding: "12px 16px 12px 42px",
                  borderRadius: "var(--radius-md)",
                  border: "1px solid var(--border-color)",
                  backgroundColor: "var(--bg-primary)",
                  color: "var(--text-primary)"
                }}
              />
              <Phone size={16} style={{ position: "absolute", left: "14px", color: "var(--text-muted)" }} />
            </div>
          </div>

          {/* Password field */}
          <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
            <label style={{ fontSize: "13px", fontWeight: 700, color: "var(--text-secondary)" }}>Password</label>
            <div style={{ position: "relative", display: "flex", alignItems: "center" }}>
              <input 
                type="password" 
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Must be at least 6 characters"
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

          {/* Confirm Password field */}
          <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
            <label style={{ fontSize: "13px", fontWeight: 700, color: "var(--text-secondary)" }}>Confirm Password</label>
            <div style={{ position: "relative", display: "flex", alignItems: "center" }}>
              <input 
                type="password" 
                required
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Re-enter password"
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
            {loading ? "Creating Account..." : "Create Account"} <ArrowRight size={16} />
          </button>
        </form>

        <div style={{ textAlign: "center", marginTop: "24px", fontSize: "14px", color: "var(--text-secondary)" }}>
          Already have an account?{" "}
          <Link to="/login" style={{ color: "var(--accent-color)", fontWeight: 700 }}>
            Login Here
          </Link>
        </div>
      </div>
    </div>
  );
};
