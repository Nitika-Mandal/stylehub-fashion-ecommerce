import React from "react";

export const ProductSkeleton = () => {
  return (
    <div style={{
      backgroundColor: "var(--card-bg)",
      border: "1px solid var(--border-color)",
      borderRadius: "var(--radius-md)",
      overflow: "hidden",
      height: "380px",
      display: "flex",
      flexDirection: "column",
      padding: "16px",
      gap: "12px"
    }}>
      <div className="skeleton" style={{ width: "100%", height: "240px", borderRadius: "var(--radius-sm)" }}></div>
      <div className="skeleton" style={{ width: "40%", height: "14px" }}></div>
      <div className="skeleton" style={{ width: "80%", height: "18px" }}></div>
      <div style={{ display: "flex", justifyContent: "space-between", marginTop: "auto" }}>
        <div className="skeleton" style={{ width: "30%", height: "20px" }}></div>
        <div className="skeleton" style={{ width: "15%", height: "16px" }}></div>
      </div>
    </div>
  );
};

export const ProductGridSkeleton = ({ count = 8 }) => {
  return (
    <div style={{
      display: "grid",
      gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))",
      gap: "30px",
      width: "100%"
    }}>
      {Array.from({ length: count }).map((_, index) => (
        <ProductSkeleton key={index} />
      ))}
    </div>
  );
};

export const DashboardStatsSkeleton = () => {
  return (
    <div style={{
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
      gap: "24px",
      marginBottom: "32px"
    }}>
      {Array.from({ length: 4 }).map((_, index) => (
        <div 
          key={index}
          style={{
            padding: "24px",
            backgroundColor: "var(--card-bg)",
            border: "1px solid var(--border-color)",
            borderRadius: "var(--radius-md)",
            height: "100px",
            display: "flex",
            flexDirection: "column",
            gap: "10px"
          }}
        >
          <div className="skeleton" style={{ width: "50%", height: "14px" }}></div>
          <div className="skeleton" style={{ width: "30%", height: "24px" }}></div>
        </div>
      ))}
    </div>
  );
};
