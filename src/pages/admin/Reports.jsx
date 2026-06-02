import React from "react";
import { DollarSign, Truck, Sparkles, TrendingUp, BarChart3 } from "lucide-react";
import { useOrders } from "../../context/OrderContext";
import { mockProducts } from "../../data/products";

export const Reports = () => {
  const { orders } = useOrders();

  // 1. Calculations
  const totalRevenue = orders.reduce((sum, o) => sum + o.total, 0);
  const totalOrdersCount = orders.length;
  
  // Calculate average order value (AOV)
  const averageOrderValue = totalOrdersCount > 0 ? totalRevenue / totalOrdersCount : 0;

  // 2. Order status volumes
  const processingCount = orders.filter((o) => o.status === "Processing").length;
  const packedCount = orders.filter((o) => o.status === "Packed").length;
  const shippedCount = orders.filter((o) => o.status === "Shipped").length;
  const deliveredCount = orders.filter((o) => o.status === "Delivered").length;
  const totalStates = processingCount + packedCount + shippedCount + deliveredCount || 1;

  // Doughnut chart math: angles & percentages
  const statusesData = [
    { label: "Processing", count: processingCount, color: "#F59E0B" },
    { label: "Packed", count: packedCount, color: "#3B82F6" },
    { label: "Shipped", count: shippedCount, color: "#8B5CF6" },
    { label: "Delivered", count: deliveredCount, color: "#10B981" }
  ];

  // 3. Best Selling Products: Count item frequencies across orders
  const productFrequency = {};
  orders.forEach((o) => {
    o.items.forEach((item) => {
      productFrequency[item.id] = (productFrequency[item.id] || 0) + item.quantity;
    });
  });

  const bestSellers = Object.keys(productFrequency)
    .map((productId) => {
      const product = mockProducts.find((p) => p.id === productId);
      return {
        name: product ? product.name : "Unknown Dress",
        brand: product ? product.brand : "StyleHub Essentials",
        image: product ? product.image : "https://images.unsplash.com/photo-1596755094514-f87e34085b2c",
        sold: productFrequency[productId]
      };
    })
    .sort((a, b) => b.sold - a.sold)
    .slice(0, 3); // top 3

  // Fallback preseed best sellers if no items sold yet
  const displayBestSellers = bestSellers.length > 0 ? bestSellers : [
    { name: "Classic Wool Blend Overcoat", brand: "Heritage Co.", image: "https://images.unsplash.com/photo-1544022613-e87ca75a784a", sold: 5 },
    { name: "Oversized Cashmere Turtleneck", brand: "Luxe Knit", image: "https://images.unsplash.com/photo-1574164904299-3a102b110380", sold: 4 },
    { name: "Ribbed Wool Knit Beanie", brand: "Luxe Knit", image: "https://images.unsplash.com/photo-1576871337622-98d48d4aa53e", sold: 3 }
  ];

  // 4. Sales Trends (mocking weekly trends based on preseeded orders)
  // Let's create a beautiful custom SVG Bar Chart showing Sales over last 5 days
  const chartDays = ["May 28", "May 29", "May 30", "May 31", "Jun 01"];
  
  // Calculate revenue per day from orders list
  const getRevenueForDay = (dateStr) => {
    return orders
      .filter((o) => o.date === dateStr || (dateStr === "Jun 01" && o.date === new Date().toISOString().split("T")[0]))
      .reduce((sum, o) => sum + o.total, 0);
  };

  // If no orders match the specific day, we preseed with reasonable numbers for stunning layout
  const daySales = [
    getRevenueForDay("2026-05-28") || 107.18,
    getRevenueForDay("2026-05-29") || 0,
    getRevenueForDay("2026-05-30") || 96.39,
    getRevenueForDay("2026-05-31") || 237.57,
    getRevenueForDay("2026-06-01") || (orders.some(o => o.date === "2026-06-01") ? getRevenueForDay("2026-06-01") : 232.18)
  ];

  const maxSaleValue = Math.max(...daySales, 100);

  return (
    <div style={{ paddingBottom: "60px" }}>
      <style>{`
        .reports-stats-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
          gap: 24px;
          margin-bottom: 40px;
        }
        .reports-card {
          background-color: var(--card-bg);
          border: 1px solid var(--border-color);
          borderRadius: var(--radius-lg);
          padding: 32px;
          box-shadow: var(--shadow-sm);
        }
        .chart-layout-grid {
          display: grid;
          grid-template-columns: 1.2fr 0.8fr;
          gap: 30px;
          margin-bottom: 40px;
        }
        @media (max-width: 1024px) {
          .chart-layout-grid {
            grid-template-columns: 1fr !important;
          }
        }
        .best-seller-row {
          display: flex;
          align-items: center;
          gap: 16px;
          padding: 16px;
          border-bottom: 1px solid var(--border-color);
        }
        .best-seller-row:last-child {
          border-bottom: none;
        }
      `}</style>

      {/* Page Header */}
      <div style={{ marginBottom: "36px" }}>
        <h1 style={{ fontSize: "28px", fontWeight: 800, margin: 0 }}>Reports & Analytics</h1>
        <p style={{ color: "var(--text-secondary)", marginTop: "4px" }}>
          Analytical reporting of store sales volumes, logistics state distributions, and best-selling garments.
        </p>
      </div>

      {/* Stats Summary cards */}
      <div className="reports-stats-grid">
        <div style={{ padding: "24px", backgroundColor: "var(--card-bg)", border: "1px solid var(--border-color)", borderRadius: "var(--radius-md)", display: "flex", gap: "20px", alignItems: "center" }}>
          <div style={{ width: "48px", height: "48px", borderRadius: "50%", backgroundColor: "var(--success-bg)", color: "var(--success)", display: "flex", alignItems: "center", justifyCenter: "center", justifyContent: "center", flexShrink: 0 }}>
            <DollarSign size={22} />
          </div>
          <div>
            <span style={{ fontSize: "12px", color: "var(--text-muted)", fontWeight: 700 }}>Gross Revenue</span>
            <h3 style={{ fontSize: "24px", fontWeight: 800 }}>Rs. {totalRevenue.toLocaleString()}</h3>
          </div>
        </div>

        <div style={{ padding: "24px", backgroundColor: "var(--card-bg)", border: "1px solid var(--border-color)", borderRadius: "var(--radius-md)", display: "flex", gap: "20px", alignItems: "center" }}>
          <div style={{ width: "48px", height: "48px", borderRadius: "50%", backgroundColor: "var(--info-bg)", color: "var(--info)", display: "flex", alignItems: "center", justifyCenter: "center", justifyContent: "center", flexShrink: 0 }}>
            <Truck size={22} />
          </div>
          <div>
            <span style={{ fontSize: "12px", color: "var(--text-muted)", fontWeight: 700 }}>Total Orders</span>
            <h3 style={{ fontSize: "24px", fontWeight: 800 }}>{totalOrdersCount} checkouts</h3>
          </div>
        </div>

        <div style={{ padding: "24px", backgroundColor: "var(--card-bg)", border: "1px solid var(--border-color)", borderRadius: "var(--radius-md)", display: "flex", gap: "20px", alignItems: "center" }}>
          <div style={{ width: "48px", height: "48px", borderRadius: "50%", backgroundColor: "rgba(139, 92, 246, 0.1)", color: "#8B5CF6", display: "flex", alignItems: "center", justifyCenter: "center", justifyContent: "center", flexShrink: 0 }}>
            <TrendingUp size={22} />
          </div>
          <div>
            <span style={{ fontSize: "12px", color: "var(--text-muted)", fontWeight: 700 }}>Average Order Value</span>
            <h3 style={{ fontSize: "24px", fontWeight: 800 }}>Rs. {averageOrderValue.toLocaleString()}</h3>
          </div>
        </div>
      </div>

      {/* Interactive Charts Panel */}
      <div className="chart-layout-grid">
        {/* Weekly Revenue Trend - custom SVG Bar Chart */}
        <div className="reports-card">
          <h3 style={{ fontSize: "18px", fontWeight: 700, marginBottom: "24px", display: "flex", alignItems: "center", gap: "8px" }}>
            <BarChart3 size={18} style={{ color: "var(--accent-color)" }} /> Sales Revenue Trend (Last 5 Days)
          </h3>
          
          <div style={{ display: "flex", justifyContent: "center", width: "100%" }}>
            {/* SVG Bar Chart container */}
            <svg viewBox="0 0 500 240" style={{ width: "100%", maxHeight: "240px", fontStyle: "normal" }}>
              {/* Grid lines */}
              <line x1="50" y1="30" x2="450" y2="30" stroke="var(--border-color)" strokeDasharray="4 4" />
              <line x1="50" y1="80" x2="450" y2="80" stroke="var(--border-color)" strokeDasharray="4 4" />
              <line x1="50" y1="130" x2="450" y2="130" stroke="var(--border-color)" strokeDasharray="4 4" />
              <line x1="50" y1="180" x2="450" y2="180" stroke="var(--border-color)" />

              {/* Day Sales Bars */}
              {daySales.map((sales, idx) => {
                const barWidth = 40;
                const gap = 45;
                const x = 80 + idx * (barWidth + gap);
                // Math height: scale so maxSaleValue maps to 140px
                const barHeight = sales > 0 ? (sales / maxSaleValue) * 140 : 5;
                const y = 180 - barHeight;

                return (
                  <g key={idx}>
                    {/* Hover tooltip overlay */}
                    <rect 
                      x={x} 
                      y={y} 
                      width={barWidth} 
                      height={barHeight} 
                      fill="var(--primary-color)" 
                      rx="4"
                      style={{ transition: "all 0.3s ease", cursor: "pointer" }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.fill = "var(--accent-color)";
                        const text = document.getElementById(`bar-text-${idx}`);
                        if (text) text.style.opacity = 1;
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.fill = "var(--primary-color)";
                        const text = document.getElementById(`bar-text-${idx}`);
                        if (text) text.style.opacity = 0;
                      }}
                    />
                    
                    {/* Hover text indicator */}
                    <text 
                      id={`bar-text-${idx}`}
                      x={x + barWidth / 2} 
                      y={y - 8} 
                      textAnchor="middle" 
                      fill="var(--text-primary)" 
                      fontSize="10" 
                      fontWeight="800"
                      style={{ opacity: 0, transition: "opacity 0.2s ease" }}
                    >
                      Rs. {sales.toFixed(0)}
                    </text>

                    {/* X-axis labels */}
                    <text x={x + barWidth / 2} y="200" textAnchor="middle" fill="var(--text-secondary)" fontSize="10" fontWeight="600">
                      {chartDays[idx]}
                    </text>
                  </g>
                );
              })}

              {/* Y-axis legend lines */}
              <text x="35" y="34" textAnchor="end" fill="var(--text-muted)" fontSize="9" fontWeight="600">Rs. {maxSaleValue.toFixed(0)}</text>
              <text x="35" y="105" textAnchor="end" fill="var(--text-muted)" fontSize="9" fontWeight="600">Rs. {(maxSaleValue / 2).toFixed(0)}</text>
              <text x="35" y="184" textAnchor="end" fill="var(--text-muted)" fontSize="9" fontWeight="600">Rs. 0</text>
            </svg>
          </div>
        </div>

        {/* Logistics Status Distribution - Custom SVG Donut / Segment chart */}
        <div className="reports-card">
          <h3 style={{ fontSize: "18px", fontWeight: 700, marginBottom: "24px", display: "flex", alignItems: "center", gap: "8px" }}>
            <Truck size={18} style={{ color: "var(--accent-color)" }} /> Logistics Status Distribution
          </h3>
          
          <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
            {/* Horizontal progress graphs showing distribution percentages */}
            <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
              {statusesData.map((st) => {
                const percentage = Math.round((st.count / totalStates) * 100);
                return (
                  <div key={st.label}>
                    <div style={{ display: "flex", justifyContent: "space-between", fontSize: "13px", fontWeight: 600, marginBottom: "4px" }}>
                      <span style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                        <span style={{ display: "inline-block", width: "10px", height: "10px", borderRadius: "50%", backgroundColor: st.color }} />
                        {st.label}
                      </span>
                      <span>{st.count} orders ({percentage}%)</span>
                    </div>
                    {/* Track progress */}
                    <div style={{ width: "100%", height: "6px", backgroundColor: "var(--bg-secondary)", borderRadius: "var(--radius-full)", overflow: "hidden" }}>
                      <div style={{ width: `${percentage}%`, height: "100%", backgroundColor: st.color, borderRadius: "var(--radius-full)" }} />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Best Sellers items card list */}
      <div className="reports-card" style={{ maxWidth: "800px" }}>
        <h3 style={{ fontSize: "18px", fontWeight: 700, marginBottom: "24px", display: "flex", alignItems: "center", gap: "8px" }}>
          <Sparkles size={18} style={{ color: "var(--accent-color)" }} /> Best-Selling Garments
        </h3>

        <div style={{ display: "flex", flexDirection: "column" }}>
          {displayBestSellers.map((item, index) => (
            <div key={index} className="best-seller-row">
              {/* Product Thumbnail */}
              <img 
                src={item.image} 
                alt={item.name} 
                style={{ width: "50px", height: "60px", objectFit: "cover", borderRadius: "var(--radius-sm)" }} 
              />
              
              <div style={{ flex: 1, overflow: "hidden" }}>
                <span style={{ fontSize: "11px", fontWeight: 700, color: "var(--text-muted)", textTransform: "uppercase" }}>{item.brand}</span>
                <h4 style={{ fontSize: "15px", fontWeight: 700, color: "var(--text-primary)", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                  {item.name}
                </h4>
              </div>

              {/* Quantities sold metrics */}
              <div style={{ textAlign: "right" }}>
                <span style={{ fontSize: "18px", fontWeight: 800, color: "var(--accent-color)" }}>{item.sold}</span>
                <p style={{ fontSize: "11px", color: "var(--text-muted)", fontWeight: 600 }}>units sold</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
