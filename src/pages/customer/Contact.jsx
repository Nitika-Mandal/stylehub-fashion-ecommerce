import React, { useState } from "react";
import { Mail, Phone, MapPin, Clock, HelpCircle, ChevronDown, Send } from "lucide-react";
import { useToast } from "../../context/ToastContext";

export const Contact = () => {
  const { showToast } = useToast();
  
  // FAQs Accordion states
  const [openFaqIndex, setOpenFaqIndex] = useState(null);

  // Form states
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });
  const [submitting, setSubmitting] = useState(false);

  const toggleFaq = (index) => {
    setOpenFaqIndex(openFaqIndex === index ? null : index);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitting(true);
    
    // simulate api delay
    setTimeout(() => {
      showToast("Your message has been sent successfully. We will get back to you within 24 hours!", "success");
      setFormData({ name: "", email: "", subject: "", message: "" });
      setSubmitting(false);
    }, 1000);
  };

  const faqs = [
    {
      q: "What is your return and exchange policy?",
      a: "We offer a 30-day hassle-free return and exchange policy for all items in original condition with tags attached. Pre-printed shipping return labels are provided inside your clothing parcel, or you can request one inside your customer profile dashboard."
    },
    {
      q: "How long does shipping take?",
      a: "Standard shipping takes 3-5 business days. Express shipping is free for all orders above Rs. 10,000 and typically arrives in 1-2 business days. Shipping timelines and courier details can be tracked in real-time under the Track Order page."
    },
    {
      q: "Are the sizes standard US sizes?",
      a: "Yes! Our products are crafted true-to-size based on standard US clothing measurements. We recommend checking our detailed Size Guide available on every product details page, which includes precise tape-measure comparisons."
    },
    {
      q: "How can I contact the admin or support team?",
      a: "You can write to us directly using this contact form, or email support@stylehub.com. Our support team is available 24/7 and typically answers all queries within a couple of business hours."
    }
  ];

  return (
    <div className="container" style={{ padding: "40px 24px 80px" }}>
      <style>{`
        .contact-layout { display: flex; gap: 60px; margin-bottom: 80px; align-items: start; }
        .contact-form-panel { flex: 1.2; }
        .contact-info-panel { flex: 0.8; }
        .faq-item {
          border: 1px solid var(--border-color);
          border-radius: var(--radius-md);
          background-color: var(--card-bg);
          margin-bottom: 12px;
          overflow: hidden;
        }
        .faq-question {
          padding: 18px 24px;
          font-weight: 700;
          cursor: pointer;
          display: flex;
          justify-content: space-between;
          align-items: center;
          user-select: none;
          color: var(--text-primary);
        }
        .faq-question:hover {
          background-color: var(--bg-secondary);
        }
        .faq-answer {
          padding: 0 24px 18px;
          color: var(--text-secondary);
          font-size: 14px;
          line-height: 1.6;
          border-top: 1px solid transparent;
        }
        .faq-answer.show {
          border-top-color: var(--border-color);
          animation: fade-down-answer 0.25s ease forwards;
        }
        @keyframes fade-down-answer {
          from { opacity: 0; transform: translateY(-4px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @media (max-width: 900px) {
          .contact-layout { flex-direction: column !important; }
          .contact-info-panel { width: 100% !important; }
        }
      `}</style>

      {/* Page Header */}
      <div style={{ textAlign: "center", marginBottom: "60px" }}>
        <h1 style={{ fontSize: "36px", fontWeight: 800, margin: "0 0 12px" }}>Contact Us</h1>
        <p style={{ color: "var(--text-secondary)", maxWidth: "500px", margin: "0 auto" }}>
          Have a question about sizing, custom fits, or shipping logistics? Write to us and our support team will handle it!
        </p>
      </div>

      <div className="contact-layout">
        {/* Contact Form Panel */}
        <form onSubmit={handleSubmit} className="contact-form-panel" style={{
          backgroundColor: "var(--card-bg)",
          border: "1px solid var(--border-color)",
          borderRadius: "var(--radius-lg)",
          padding: "40px",
          boxShadow: "var(--shadow-sm)"
        }}>
          <h3 style={{ fontSize: "20px", fontWeight: 800, marginBottom: "24px", display: "flex", gap: "10px", alignItems: "center" }}>
            <Mail size={20} style={{ color: "var(--accent-color)" }} /> Write Us A Message
          </h3>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px", marginBottom: "20px" }}>
            <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
              <label style={{ fontSize: "13px", fontWeight: 700, color: "var(--text-secondary)" }}>Your Name</label>
              <input 
                type="text" 
                name="name" 
                required 
                value={formData.name} 
                onChange={handleInputChange}
                placeholder="e.g. Alice Smith"
                style={{ padding: "12px 16px", border: "1px solid var(--border-color)", borderRadius: "var(--radius-md)", backgroundColor: "var(--bg-primary)", color: "var(--text-primary)" }}
              />
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
              <label style={{ fontSize: "13px", fontWeight: 700, color: "var(--text-secondary)" }}>Email Address</label>
              <input 
                type="email" 
                name="email" 
                required 
                value={formData.email} 
                onChange={handleInputChange}
                placeholder="e.g. alice@example.com"
                style={{ padding: "12px 16px", border: "1px solid var(--border-color)", borderRadius: "var(--radius-md)", backgroundColor: "var(--bg-primary)", color: "var(--text-primary)" }}
              />
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "6px", marginBottom: "20px" }}>
            <label style={{ fontSize: "13px", fontWeight: 700, color: "var(--text-secondary)" }}>Subject Topic</label>
            <input 
              type="text" 
              name="subject" 
              required 
              value={formData.subject} 
              onChange={handleInputChange}
              placeholder="e.g. Sizing Exchange, Pre-Order Inquiry"
              style={{ padding: "12px 16px", border: "1px solid var(--border-color)", borderRadius: "var(--radius-md)", backgroundColor: "var(--bg-primary)", color: "var(--text-primary)" }}
            />
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "6px", marginBottom: "32px" }}>
            <label style={{ fontSize: "13px", fontWeight: 700, color: "var(--text-secondary)" }}>Message Body</label>
            <textarea 
              name="message" 
              required 
              rows={5}
              value={formData.message} 
              onChange={handleInputChange}
              placeholder="Tell us what you need help with..."
              style={{ padding: "12px 16px", border: "1px solid var(--border-color)", borderRadius: "var(--radius-md)", backgroundColor: "var(--bg-primary)", color: "var(--text-primary)", resize: "vertical" }}
            />
          </div>

          <button 
            type="submit" 
            disabled={submitting}
            className="btn btn-primary"
            style={{ width: "100%", justifyContent: "center", padding: "14px" }}
          >
            <Send size={16} /> {submitting ? "Sending message..." : "Submit Message Request"}
          </button>
        </form>

        {/* Contact Info Panel */}
        <aside className="contact-info-panel" style={{ display: "flex", flexDirection: "column", gap: "32px" }}>
          {/* Details list */}
          <div style={{
            backgroundColor: "var(--bg-secondary)",
            border: "1px solid var(--border-color)",
            borderRadius: "var(--radius-lg)",
            padding: "32px"
          }}>
            <h3 style={{ fontSize: "20px", fontWeight: 800, marginBottom: "24px" }}>Store Details</h3>
            <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "20px" }}>
              <li style={{ display: "flex", gap: "16px", alignItems: "start" }}>
                <MapPin size={22} style={{ color: "var(--accent-color)", flexShrink: 0 }} />
                <div>
                  <h4 style={{ fontSize: "14px", fontWeight: 700 }}>StyleHub Headquarters</h4>
                  <p style={{ fontSize: "13px", color: "var(--text-secondary)", marginTop: "4px" }}>Durbar Marg, Kathmandu, Nepal</p>
                </div>
              </li>
              <li style={{ display: "flex", gap: "16px", alignItems: "start" }}>
                <Phone size={20} style={{ color: "var(--accent-color)", flexShrink: 0 }} />
                <div>
                  <h4 style={{ fontSize: "14px", fontWeight: 700 }}>Call Hotline</h4>
                  <p style={{ fontSize: "13px", color: "var(--text-secondary)", marginTop: "4px" }}>+977 1-4220000 (Mon - Sun, 9am - 8pm NPT)</p>
                </div>
              </li>
              <li style={{ display: "flex", gap: "16px", alignItems: "start" }}>
                <Clock size={20} style={{ color: "var(--accent-color)", flexShrink: 0 }} />
                <div>
                  <h4 style={{ fontSize: "14px", fontWeight: 700 }}>Operational Hours</h4>
                  <p style={{ fontSize: "13px", color: "var(--text-secondary)", marginTop: "4px" }}>Online storefront: 24/7 active.<br />Customer support: 24/7 active.</p>
                </div>
              </li>
            </ul>
          </div>

          {/* Map Mockup */}
          <div style={{
            borderRadius: "var(--radius-lg)",
            overflow: "hidden",
            height: "220px",
            border: "1px solid var(--border-color)",
            position: "relative"
          }}>
            <img 
              src="https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=600&auto=format&fit=crop" 
              alt="Map Mockup" 
              style={{ width: "100%", height: "100%", objectFit: "cover" }} 
            />
            {/* Overlay tag */}
            <div style={{
              position: "absolute",
              bottom: "16px",
              left: "16px",
              backgroundColor: "var(--primary-color)",
              color: "var(--bg-primary)",
              padding: "6px 14px",
              borderRadius: "var(--radius-sm)",
              fontSize: "12px",
              fontWeight: 700
            }}>
              Manhattan Flagship Store
            </div>
          </div>
        </aside>
      </div>

      {/* Accordion FAQ Section */}
      <section style={{ borderTop: "1px solid var(--border-color)", paddingTop: "60px" }}>
        <div style={{ textAlign: "center", marginBottom: "40px" }}>
          <h2 style={{ fontSize: "28px", fontWeight: 800, marginBottom: "8px", display: "flex", gap: "8px", alignItems: "center", justifyContent: "center" }}>
            <HelpCircle size={24} style={{ color: "var(--accent-color)" }} /> Frequently Asked Questions
          </h2>
          <p style={{ color: "var(--text-secondary)" }}>Quick answers to our most common shopping inquiries.</p>
        </div>

        <div style={{ maxWidth: "800px", margin: "0 auto" }}>
          {faqs.map((faq, index) => {
            const isOpen = openFaqIndex === index;
            return (
              <div key={index} className="faq-item">
                <div className="faq-question" onClick={() => toggleFaq(index)}>
                  <span>{faq.q}</span>
                  <ChevronDown 
                    size={18} 
                    style={{
                      transform: isOpen ? "rotate(180deg)" : "rotate(0deg)",
                      transition: "transform var(--transition-fast)",
                      color: isOpen ? "var(--accent-color)" : "var(--text-secondary)"
                    }} 
                  />
                </div>
                {isOpen && (
                  <div className={`faq-answer ${isOpen ? 'show' : ''}`}>
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
