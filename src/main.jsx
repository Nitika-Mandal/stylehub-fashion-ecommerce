import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

// Programmatically validate and clean up corrupted localStorage keys at boot
const storageKeys = [
  "stylehub_user",
  "stylehub_customers",
  "stylehub_cart",
  "stylehub_wishlist",
  "stylehub_orders",
  "stylehub_catalog_products",
  "stylehub_theme"
];
storageKeys.forEach((key) => {
  try {
    const value = localStorage.getItem(key);
    if (value && value !== "undefined") {
      JSON.parse(value);
    }
  } catch (e) {
    console.warn(`Cleaning up corrupted localStorage key "${key}":`, e);
    try {
      localStorage.removeItem(key);
    } catch (err) {
      console.error(err);
    }
  }
});

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
