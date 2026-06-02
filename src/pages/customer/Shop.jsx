import React, { useState, useEffect } from "react";
import { useLocation, useSearchParams } from "react-router-dom";
import { Search, SlidersHorizontal, Grid, List, RefreshCw, Star, X } from "lucide-react";
import { mockProducts } from "../../data/products";
import { ProductCard } from "../../components/ProductCard";
import { QuickViewModal } from "../../components/QuickViewModal";
import { ProductGridSkeleton } from "../../components/Skeletons";

export const Shop = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  
  // Search parameters parsing
  const categoryParam = searchParams.get("category") || "";
  const searchParam = searchParams.get("search") || "";

  // Core Filters States
  const [searchTerm, setSearchTerm] = useState(searchParam);
  const [selectedCategory, setSelectedCategory] = useState(categoryParam);
  const [priceRange, setPriceRange] = useState(25000); // Max product price is Rs. 19999, let's keep slider max at Rs. 25000
  const [sortOption, setSortOption] = useState("default");
  
  // UI states
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState(null);
  const [showMobileFilters, setShowMobileFilters] = useState(false);

  // Sync state with url query parameters
  useEffect(() => {
    setSearchTerm(searchParam);
    setSelectedCategory(categoryParam);
  }, [searchParam, categoryParam]);

  // Main filtering & sorting effect
  useEffect(() => {
    setIsLoading(true);
    
    // Simulate minor API loading latency for premium skeleton loaders
    const timer = setTimeout(() => {
      let result = [...mockProducts];

      // 1. Category Filter
      if (selectedCategory) {
        result = result.filter((p) => p.category === selectedCategory);
      }

      // 2. Search Text Filter
      if (searchTerm.trim()) {
        const query = searchTerm.toLowerCase();
        result = result.filter(
          (p) =>
            p.name.toLowerCase().includes(query) ||
            p.brand.toLowerCase().includes(query) ||
            p.description.toLowerCase().includes(query)
        );
      }

      // 3. Price Filter
      result = result.filter((p) => p.price <= priceRange);

      // 4. Sorting Options
      switch (sortOption) {
        case "price-low":
          result.sort((a, b) => a.price - b.price);
          break;
        case "price-high":
          result.sort((a, b) => b.price - a.price);
          break;
        case "rating":
          result.sort((a, b) => b.rating - a.rating);
          break;
        case "popular":
          result.sort((a, b) => b.stock - a.stock); // simulated popularity by stock volumes
          break;
        default:
          // default sorting leaves list untouched
          break;
      }

      setFilteredProducts(result);
      setIsLoading(false);
    }, 400);

    return () => clearTimeout(timer);
  }, [searchTerm, selectedCategory, priceRange, sortOption]);

  const handleResetFilters = () => {
    setSearchTerm("");
    setSelectedCategory("");
    setPriceRange(25000);
    setSortOption("default");
    setSearchParams({});
  };

  const handleCategorySelect = (category) => {
    setSelectedCategory(category);
    // update URL parameter
    if (category) {
      setSearchParams({ category });
    } else {
      setSearchParams({});
    }
  };

  const categories = ["Men's Wear", "Women's Wear", "Kids Wear", "Accessories"];

  return (
    <div className="container" style={{ padding: "40px 24px 80px" }}>
      <style>{`
        .filter-panel { width: 280px; flex-shrink: 0; }
        .shop-grid { flex-grow: 1; }
        .filter-group { border-bottom: 1px solid var(--border-color); padding-bottom: 24px; margin-bottom: 24px; }
        .filter-title { font-size: 15px; fontWeight: 700; margin-bottom: 12px; }
        .category-item { 
          display: flex; 
          align-items: center; 
          padding: 8px 12px; 
          border-radius: var(--radius-sm); 
          cursor: pointer; 
          font-weight: 500;
          color: var(--text-secondary);
          transition: all var(--transition-fast);
        }
        .category-item.active {
          background-color: var(--primary-color);
          color: var(--bg-primary);
        }
        .category-item:hover:not(.active) {
          background-color: var(--bg-secondary);
          color: var(--text-primary);
        }
        @media (max-width: 1024px) {
          .filter-panel { display: none !important; }
          .mobile-filter-drawer {
            position: fixed;
            inset: 0;
            background-color: var(--bg-primary);
            z-index: 300;
            padding: 24px;
            overflow: auto;
            display: flex;
            flex-direction: column;
            animation: slide-up-drawer 0.3s ease forwards;
          }
          @keyframes slide-up-drawer {
            from { transform: translateY(100%); }
            to { transform: translateY(0); }
          }
        }
      `}</style>

      {/* Page Header */}
      <div style={{ marginBottom: "40px" }}>
        <h1 style={{ fontSize: "36px", fontWeight: 800, margin: "0 0 10px" }}>Shop The Collection</h1>
        <p style={{ color: "var(--text-secondary)" }}>
          Showing {filteredProducts.length} of {mockProducts.length} high-quality clothing essentials.
        </p>
      </div>

      <div style={{ display: "flex", gap: "40px", alignItems: "flex-start" }}>
        {/* Sidebar Filters - Desktop */}
        <aside className="filter-panel">
          {/* Search filter */}
          <div className="filter-group">
            <h4 className="filter-title">Search Products</h4>
            <div style={{ position: "relative", display: "flex", alignItems: "center" }}>
              <input 
                type="text"
                placeholder="Type keywords..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                style={{
                  width: "100%",
                  padding: "10px 12px 10px 38px",
                  borderRadius: "var(--radius-md)",
                  border: "1px solid var(--border-color)",
                  backgroundColor: "var(--bg-secondary)",
                  color: "var(--text-primary)",
                  fontSize: "14px"
                }}
              />
              <Search size={16} style={{ position: "absolute", left: "12px", color: "var(--text-muted)" }} />
              {searchTerm && (
                <button 
                  onClick={() => setSearchTerm("")}
                  style={{ position: "absolute", right: "12px", display: "inline-flex" }}
                >
                  <X size={14} />
                </button>
              )}
            </div>
          </div>

          {/* Categories list */}
          <div className="filter-group">
            <h4 className="filter-title">Categories</h4>
            <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
              <div 
                className={`category-item ${selectedCategory === "" ? "active" : ""}`}
                onClick={() => handleCategorySelect("")}
              >
                All Collections
              </div>
              {categories.map((cat) => (
                <div 
                  key={cat}
                  className={`category-item ${selectedCategory === cat ? "active" : ""}`}
                  onClick={() => handleCategorySelect(cat)}
                >
                  {cat}
                </div>
              ))}
            </div>
          </div>

          {/* Price Range Slider */}
          <div className="filter-group">
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "8px" }}>
              <h4 className="filter-title" style={{ margin: 0 }}>Max Price</h4>
              <span style={{ fontWeight: 800, color: "var(--accent-color)" }}>Rs. {priceRange.toLocaleString()}</span>
            </div>
            <input 
              type="range" 
              min="1000" 
              max="25000" 
              value={priceRange}
              onChange={(e) => setPriceRange(Number(e.target.value))}
              style={{
                width: "100%",
                accentColor: "var(--primary-color)",
                height: "6px",
                borderRadius: "var(--radius-full)"
              }}
            />
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: "11px", color: "var(--text-muted)", marginTop: "6px" }}>
              <span>Rs. 1,000</span>
              <span>Rs. 25,000</span>
            </div>
          </div>

          {/* Reset Filters button */}
          <button 
            onClick={handleResetFilters}
            className="btn btn-secondary"
            style={{ width: "100%", justifyContent: "center", gap: "8px" }}
          >
            <RefreshCw size={14} /> Reset Filters
          </button>
        </aside>

        {/* Catalog Main Panel */}
        <section className="shop-grid">
          {/* Top Sorting Bar */}
          <div style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            padding: "16px 20px",
            borderRadius: "var(--radius-md)",
            backgroundColor: "var(--bg-secondary)",
            border: "1px solid var(--border-color)",
            marginBottom: "30px",
            flexWrap: "wrap",
            gap: "16px"
          }}>
            {/* Mobile Filter Toggle */}
            <button 
              className="btn btn-secondary btn-sm"
              style={{ display: "none" }}
              onClick={() => setShowMobileFilters(true)}
              id="mobile-filter-btn"
            >
              <SlidersHorizontal size={14} /> Filter / Search
            </button>
            <style>{`
              @media (max-width: 1024px) {
                #mobile-filter-btn { display: inline-flex !important; }
              }
            `}</style>

            <span style={{ fontSize: "14px", fontWeight: 600, color: "var(--text-secondary)" }}>
              Showing {filteredProducts.length} Items
            </span>

            {/* Sorting Selectors */}
            <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
              <span style={{ fontSize: "13px", fontWeight: 600, color: "var(--text-muted)", whiteSpace: "nowrap" }}>Sort By:</span>
              <select 
                value={sortOption}
                onChange={(e) => setSortOption(e.target.value)}
                style={{
                  padding: "8px 12px",
                  borderRadius: "var(--radius-sm)",
                  border: "1px solid var(--border-color)",
                  backgroundColor: "var(--bg-primary)",
                  color: "var(--text-primary)",
                  fontSize: "13px",
                  fontWeight: 600,
                  cursor: "pointer"
                }}
              >
                <option value="default">Default Features</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Rating: High to Low</option>
                <option value="popular">Popular Demand</option>
              </select>
            </div>
          </div>

          {/* Catalog Grid */}
          {isLoading ? (
            <ProductGridSkeleton count={8} />
          ) : filteredProducts.length === 0 ? (
            <div style={{
              textAlign: "center",
              padding: "80px 24px",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: "16px"
            }}>
              <X size={48} style={{ color: "var(--text-muted)" }} />
              <h3 style={{ fontSize: "20px", fontWeight: 700 }}>No Products Match Your Search</h3>
              <p style={{ color: "var(--text-secondary)", maxWidth: "450px" }}>
                We couldn't find any results based on your selected filters. Try broadening your keywords or resetting your filter fields.
              </p>
              <button onClick={handleResetFilters} className="btn btn-primary btn-sm">
                Reset All Filters
              </button>
            </div>
          ) : (
            <div style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))",
              gap: "30px"
            }}>
              {filteredProducts.map((product) => (
                <ProductCard 
                  key={product.id}
                  product={product}
                  onQuickView={(p) => setQuickViewProduct(p)}
                />
              ))}
            </div>
          )}
        </section>
      </div>

      {/* Mobile Filters Drawer */}
      {showMobileFilters && (
        <div className="mobile-filter-drawer">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "32px", paddingBottom: "16px", borderBottom: "1px solid var(--border-color)" }}>
            <h3 style={{ fontSize: "20px", fontWeight: 800 }}>Filters</h3>
            <button className="btn-icon" onClick={() => setShowMobileFilters(false)}>
              <X size={20} />
            </button>
          </div>

          {/* Search filter */}
          <div className="filter-group">
            <h4 className="filter-title">Search Products</h4>
            <div style={{ position: "relative", display: "flex", alignItems: "center" }}>
              <input 
                type="text"
                placeholder="Type keywords..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                style={{
                  width: "100%",
                  padding: "12px 16px 12px 40px",
                  borderRadius: "var(--radius-md)",
                  border: "1px solid var(--border-color)",
                  backgroundColor: "var(--bg-secondary)",
                  color: "var(--text-primary)"
                }}
              />
              <Search size={18} style={{ position: "absolute", left: "14px", color: "var(--text-muted)" }} />
            </div>
          </div>

          {/* Categories */}
          <div className="filter-group">
            <h4 className="filter-title">Categories</h4>
            <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
              <div 
                className={`category-item ${selectedCategory === "" ? "active" : ""}`}
                onClick={() => { handleCategorySelect(""); setShowMobileFilters(false); }}
              >
                All Collections
              </div>
              {categories.map((cat) => (
                <div 
                  key={cat}
                  className={`category-item ${selectedCategory === cat ? "active" : ""}`}
                  onClick={() => { handleCategorySelect(cat); setShowMobileFilters(false); }}
                >
                  {cat}
                </div>
              ))}
            </div>
          </div>

          {/* Price Range */}
          <div className="filter-group">
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "8px" }}>
              <h4 className="filter-title" style={{ margin: 0 }}>Max Price</h4>
              <span style={{ fontWeight: 800, color: "var(--accent-color)" }}>Rs. {priceRange.toLocaleString()}</span>
            </div>
            <input 
              type="range" 
              min="1000" 
              max="25000" 
              value={priceRange}
              onChange={(e) => setPriceRange(Number(e.target.value))}
              style={{ width: "100%", accentColor: "var(--primary-color)" }}
            />
          </div>

          <div style={{ display: "flex", gap: "12px", marginTop: "auto", paddingTop: "24px" }}>
            <button 
              onClick={() => { handleResetFilters(); setShowMobileFilters(false); }}
              className="btn btn-secondary"
              style={{ flex: 1, justifyContent: "center" }}
            >
              Reset
            </button>
            <button 
              onClick={() => setShowMobileFilters(false)}
              className="btn btn-primary"
              style={{ flex: 1, justifyContent: "center" }}
            >
              Apply Filters
            </button>
          </div>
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
