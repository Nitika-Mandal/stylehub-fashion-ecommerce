import React, { useState, useEffect } from "react";
import { Plus, Edit, Trash2, Search, X, Loader2 } from "lucide-react";
import { mockProducts } from "../../data/products";
import { useToast } from "../../context/ToastContext";

export const ProductManagement = () => {
  const { showToast } = useToast();
  
  const [productsList, setProductsList] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(false);

  // Form modals state
  const [showModal, setShowModal] = useState(false);
  const [modalType, setModalType] = useState("add"); // "add" or "edit"
  const [currentProductId, setCurrentProductId] = useState(null);

  // Form fields
  const [formData, setFormData] = useState({
    name: "",
    category: "Men's Wear",
    brand: "",
    price: "",
    description: "",
    stock: "",
    sizes: [],
    colors: [],
    image: ""
  });

  // Available constants
  const categoriesList = ["Men's Wear", "Women's Wear", "Kids Wear", "Accessories"];
  const sizesList = ["XS", "S", "M", "L", "XL", "XXL", "2T", "3T", "4T", "5T", "One Size"];
  const colorsPalette = [
    { code: "#111827", name: "Stealth Black" },
    { code: "#ffffff", name: "Pure White" },
    { code: "#3498DB", name: "Classic Indigo" },
    { code: "#E74C3C", name: "Ruby Crimson" },
    { code: "#BDC3C7", name: "Heather Grey" },
    { code: "#27AE60", name: "Olive Green" },
    { code: "#F5CBA7", name: "Warm Beige" },
    { code: "#F4D03F", name: "Imperial Gold" }
  ];

  useEffect(() => {
    // Load products list from mockProducts (which reads from localStorage!)
    setProductsList(mockProducts);
  }, []);

  const saveProductsToStorage = (updatedList) => {
    setProductsList(updatedList);
    localStorage.setItem("stylehub_catalog_products", JSON.stringify(updatedList));
    // Immediately synchronize local mockProducts array by reloading or modifying it in memory
    // Because products.js is loaded as module, re-assigning it is not allowed directly
    // but the next page load or refresh will pick it up, and we also sync the local state.
    // To ensure immediate effect on this screen, we update state!
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleCheckboxChange = (size) => {
    setFormData((prev) => {
      const sizes = prev.sizes.includes(size)
        ? prev.sizes.filter((s) => s !== size)
        : [...prev.sizes, size];
      return { ...prev, sizes };
    });
  };

  const handleColorToggle = (colorCode) => {
    setFormData((prev) => {
      const colors = prev.colors.includes(colorCode)
        ? prev.colors.filter((c) => c !== colorCode)
        : [...prev.colors, colorCode];
      return { ...prev, colors };
    });
  };

  const handleOpenAddModal = () => {
    setFormData({
      name: "",
      category: "Men's Wear",
      brand: "",
      price: "",
      description: "",
      stock: "",
      sizes: [],
      colors: [],
      image: ""
    });
    setModalType("add");
    setShowModal(true);
  };

  const handleOpenEditModal = (product) => {
    setFormData({
      name: product.name,
      category: product.category,
      brand: product.brand,
      price: product.price.toString(),
      description: product.description,
      stock: product.stock.toString(),
      sizes: product.sizes || [],
      colors: product.colors || [],
      image: product.image
    });
    setCurrentProductId(product.id);
    setModalType("edit");
    setShowModal(true);
  };

  const handleDeleteProduct = (productId) => {
    if (window.confirm("Are you sure you want to delete this product from catalog?")) {
      const updated = productsList.filter((p) => p.id !== productId);
      saveProductsToStorage(updated);
      showToast("Product deleted successfully.", "info");
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Validations
    if (!formData.name.trim()) {
      showToast("Please enter product name.", "error");
      return;
    }
    if (Number(formData.price) <= 0) {
      showToast("Price must be a positive number.", "error");
      return;
    }
    if (Number(formData.stock) < 0) {
      showToast("Stock cannot be negative.", "error");
      return;
    }
    if (formData.sizes.length === 0) {
      showToast("Please check at least one size.", "error");
      return;
    }
    if (formData.colors.length === 0) {
      showToast("Please select at least one color.", "error");
      return;
    }
    if (!formData.image.trim()) {
      showToast("Please enter product image URL.", "error");
      return;
    }

    setLoading(true);

    setTimeout(() => {
      if (modalType === "add") {
        const newProduct = {
          id: "p_" + Date.now(),
          name: formData.name,
          category: formData.category,
          brand: formData.brand || "StyleHub Essentials",
          price: parseFloat(Number(formData.price).toFixed(2)),
          description: formData.description || "Designer wear curated for you.",
          stock: parseInt(formData.stock, 10),
          sizes: formData.sizes,
          colors: formData.colors,
          colorNames: formData.colors.map(c => {
            const found = colorsPalette.find(p => p.code === c);
            return found ? found.name : "Custom Color";
          }),
          rating: 4.5 // Default rating for newly added items
        };

        const updated = [...productsList, newProduct];
        saveProductsToStorage(updated);
        showToast("Product added to catalog!", "success");
      } else {
        const updated = productsList.map((p) => {
          if (p.id === currentProductId) {
            return {
              ...p,
              name: formData.name,
              category: formData.category,
              brand: formData.brand || p.brand,
              price: parseFloat(Number(formData.price).toFixed(2)),
              description: formData.description,
              stock: parseInt(formData.stock, 10),
              sizes: formData.sizes,
              colors: formData.colors,
              colorNames: formData.colors.map(c => {
                const found = colorsPalette.find(p => p.code === c);
                return found ? found.name : "Custom Color";
              })
            };
          }
          return p;
        });

        saveProductsToStorage(updated);
        showToast("Product details updated!", "success");
      }

      setShowModal(false);
      setLoading(false);
    }, 600);
  };

  // Filter lists based on search
  const filteredProducts = productsList.filter(
    (p) =>
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.brand.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div style={{ paddingBottom: "60px" }}>
      <style>{`
        .product-crud-table {
          width: 100%;
          border-collapse: collapse;
          font-size: 14px;
        }
        .product-crud-table th {
          padding: 16px;
          font-weight: 700;
          color: var(--text-secondary);
          background-color: var(--bg-secondary);
          border-bottom: 2px solid var(--border-color);
        }
        .product-crud-table td {
          padding: 16px;
          border-bottom: 1px solid var(--border-color);
          vertical-align: middle;
        }
        .product-crud-table tr:hover {
          background-color: var(--bg-secondary);
        }
        .form-modal-overlay {
          position: fixed;
          inset: 0;
          background-color: rgba(0, 0, 0, 0.5);
          backdrop-filter: blur(4px);
          z-index: 500;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 16px;
        }
        .form-grid-layout {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 16px;
        }
      `}</style>

      {/* Page Header */}
      <div style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: "36px",
        flexWrap: "wrap",
        gap: "16px"
      }}>
        <div>
          <h1 style={{ fontSize: "28px", fontWeight: 800, margin: 0 }}>Product Management</h1>
          <p style={{ color: "var(--text-secondary)", marginTop: "4px" }}>
            Add, update, or remove clothing items in the store's global database catalog.
          </p>
        </div>
        
        <button onClick={handleOpenAddModal} className="btn btn-primary" style={{ gap: "8px" }}>
          <Plus size={16} /> Add Product
        </button>
      </div>

      {/* Filters Search Bar */}
      <div style={{
        padding: "20px",
        borderRadius: "var(--radius-md)",
        border: "1px solid var(--border-color)",
        backgroundColor: "var(--card-bg)",
        marginBottom: "24px",
        display: "flex",
        alignItems: "center",
        position: "relative",
        maxWidth: "400px"
      }}>
        <input 
          type="text" 
          placeholder="Search name, brand, category..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          style={{
            width: "100%",
            paddingLeft: "32px",
            color: "var(--text-primary)"
          }}
        />
        <Search size={16} style={{ position: "absolute", left: "20px", color: "var(--text-muted)" }} />
        {searchQuery && (
          <button onClick={() => setSearchQuery("")} style={{ position: "absolute", right: "20px" }}>
            <X size={14} />
          </button>
        )}
      </div>

      {/* Catalog Table */}
      <div style={{
        backgroundColor: "var(--card-bg)",
        border: "1px solid var(--border-color)",
        borderRadius: "var(--radius-lg)",
        overflow: "hidden",
        boxShadow: "var(--shadow-sm)"
      }}>
        <div style={{ overflowX: "auto" }}>
          <table className="product-crud-table">
            <thead>
              <tr>
                <th style={{ paddingLeft: "24px" }}>Product</th>
                <th>Category</th>
                <th>Brand</th>
                <th>Price</th>
                <th>Stock</th>
                <th>Rating</th>
                <th style={{ paddingRight: "24px", textAlign: "right" }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredProducts.map((p) => (
                <tr key={p.id}>
                  {/* Image and name row */}
                  <td style={{ display: "flex", gap: "16px", alignItems: "center", paddingLeft: "24px" }}>
                    <img 
                      src={p.image} 
                      alt={p.name} 
                      style={{ width: "40px", height: "50px", objectFit: "cover", borderRadius: "var(--radius-sm)" }} 
                    />
                    <div style={{ overflow: "hidden" }}>
                      <span style={{ fontWeight: 700, color: "var(--text-primary)", display: "block" }}>{p.name}</span>
                      <span style={{ fontSize: "11px", color: "var(--text-muted)" }}>ID: {p.id}</span>
                    </div>
                  </td>
                  
                  <td><span className="badge badge-info">{p.category}</span></td>
                  <td>{p.brand}</td>
                  <td style={{ fontWeight: 700 }}>Rs. {p.price.toLocaleString()}</td>
                  
                  <td>
                    <span className={`badge ${p.stock > 5 ? 'badge-success' : p.stock > 0 ? 'badge-warning' : 'badge-danger'}`}>
                      {p.stock > 0 ? `${p.stock} units` : 'Out of Stock'}
                    </span>
                  </td>
                  
                  <td>★ {p.rating}</td>
                  
                  <td style={{ paddingRight: "24px", textAlign: "right" }}>
                    <div style={{ display: "inline-flex", gap: "8px" }}>
                      <button 
                        onClick={() => handleOpenEditModal(p)}
                        className="btn-icon" 
                        style={{ width: "32px", height: "32px" }}
                        title="Edit Details"
                      >
                        <Edit size={14} />
                      </button>
                      <button 
                        onClick={() => handleDeleteProduct(p.id)}
                        className="btn-icon" 
                        style={{ width: "32px", height: "32px", color: "var(--danger)" }}
                        title="Delete Product"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add / Edit Form Modal Popup */}
      {showModal && (
        <div className="form-modal-overlay" onClick={() => setShowModal(false)}>
          <div 
            style={{
              width: "100%",
              maxWidth: "680px",
              maxHeight: "90vh",
              backgroundColor: "var(--bg-primary)",
              borderRadius: "var(--radius-lg)",
              padding: "36px",
              boxShadow: "var(--shadow-xl)",
              overflowY: "auto",
              position: "relative"
            }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close */}
            <button 
              onClick={() => setShowModal(false)}
              className="btn-icon"
              style={{ position: "absolute", top: "20px", right: "20px", width: "32px", height: "32px" }}
            >
              <X size={16} />
            </button>

            <h3 style={{ fontSize: "20px", fontWeight: 800, marginBottom: "24px" }}>
              {modalType === "add" ? "Add Catalog Product" : "Edit Product Details"}
            </h3>

            <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
              <div className="form-grid-layout">
                <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                  <label style={{ fontSize: "12px", fontWeight: 700, color: "var(--text-secondary)" }}>Product Name</label>
                  <input 
                    type="text" 
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleInputChange}
                    style={{ padding: "10px 14px", border: "1px solid var(--border-color)", borderRadius: "var(--radius-md)" }}
                    placeholder="e.g. Vintage Leather Jacket"
                  />
                </div>
                
                <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                  <label style={{ fontSize: "12px", fontWeight: 700, color: "var(--text-secondary)" }}>Brand Name</label>
                  <input 
                    type="text" 
                    name="brand"
                    required
                    value={formData.brand}
                    onChange={handleInputChange}
                    style={{ padding: "10px 14px", border: "1px solid var(--border-color)", borderRadius: "var(--radius-md)" }}
                    placeholder="e.g. Rogue Co."
                  />
                </div>
              </div>

              <div className="form-grid-layout">
                <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                  <label style={{ fontSize: "12px", fontWeight: 700, color: "var(--text-secondary)" }}>Category</label>
                  <select
                    name="category"
                    value={formData.category}
                    onChange={handleInputChange}
                    style={{ padding: "10px 14px", border: "1px solid var(--border-color)", borderRadius: "var(--radius-md)", cursor: "pointer", backgroundColor: "var(--bg-primary)" }}
                  >
                    {categoriesList.map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>
                
                <div className="form-grid-layout">
                  <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                    <label style={{ fontSize: "12px", fontWeight: 700, color: "var(--text-secondary)" }}>Price (Rs.)</label>
                    <input 
                      type="number" 
                      step="0.01"
                      name="price"
                      required
                      value={formData.price}
                      onChange={handleInputChange}
                      style={{ padding: "10px 14px", border: "1px solid var(--border-color)", borderRadius: "var(--radius-md)" }}
                      placeholder="e.g. 89.99"
                    />
                  </div>
                  
                  <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                    <label style={{ fontSize: "12px", fontWeight: 700, color: "var(--text-secondary)" }}>Stock Qty</label>
                    <input 
                      type="number" 
                      name="stock"
                      required
                      value={formData.stock}
                      onChange={handleInputChange}
                      style={{ padding: "10px 14px", border: "1px solid var(--border-color)", borderRadius: "var(--radius-md)" }}
                      placeholder="e.g. 15"
                    />
                  </div>
                </div>
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                <label style={{ fontSize: "12px", fontWeight: 700, color: "var(--text-secondary)" }}>Description</label>
                <textarea 
                  name="description"
                  required
                  rows={3}
                  value={formData.description}
                  onChange={handleInputChange}
                  style={{ padding: "10px 14px", border: "1px solid var(--border-color)", borderRadius: "var(--radius-md)", resize: "vertical" }}
                  placeholder="Explain design elements and fabric structure..."
                />
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                <label style={{ fontSize: "12px", fontWeight: 700, color: "var(--text-secondary)" }}>Image URL</label>
                <input 
                  type="text" 
                  name="image"
                  required
                  value={formData.image}
                  onChange={handleInputChange}
                  style={{ padding: "10px 14px", border: "1px solid var(--border-color)", borderRadius: "var(--radius-md)" }}
                  placeholder="e.g. https://images.unsplash.com/..."
                />
              </div>

              {/* Sizes checklist */}
              <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                <label style={{ fontSize: "12px", fontWeight: 700, color: "var(--text-secondary)" }}>Available Sizes</label>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "10px", marginTop: "4px" }}>
                  {sizesList.map((size) => (
                    <label key={size} style={{ display: "inline-flex", alignItems: "center", gap: "6px", fontSize: "13px", cursor: "pointer" }}>
                      <input 
                        type="checkbox" 
                        checked={formData.sizes.includes(size)}
                        onChange={() => handleCheckboxChange(size)}
                        style={{ accentColor: "var(--primary-color)" }}
                      />
                      <span>{size}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Colors checklist */}
              <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                <label style={{ fontSize: "12px", fontWeight: 700, color: "var(--text-secondary)" }}>Available Colors</label>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "12px", marginTop: "6px" }}>
                  {colorsPalette.map((col) => {
                    const isChecked = formData.colors.includes(col.code);
                    return (
                      <button
                        type="button"
                        key={col.code}
                        onClick={() => handleColorToggle(col.code)}
                        style={{
                          width: "28px",
                          height: "28px",
                          borderRadius: "50%",
                          backgroundColor: col.code,
                          border: isChecked ? "2px solid var(--primary-color)" : "1px solid var(--border-color)",
                          outline: isChecked ? "2.5px solid var(--accent-color)" : "none",
                          transition: "transform var(--transition-fast)"
                        }}
                        title={col.name}
                      />
                    );
                  })}
                </div>
              </div>

              <button 
                type="submit" 
                disabled={loading}
                className="btn btn-primary"
                style={{ width: "100%", justifyContent: "center", padding: "14px", marginTop: "16px" }}
              >
                {loading ? <Loader2 className="animate-spin" size={16} /> : modalType === "add" ? "Create Product" : "Save Changes"}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
