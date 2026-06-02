import React, { createContext, useContext, useState, useEffect } from "react";
import { useAuth } from "./AuthContext";

const OrderContext = createContext();

export const useOrders = () => useContext(OrderContext);

export const OrderProvider = ({ children }) => {
  const { updateCustomerStats } = useAuth();
  
  const [orders, setOrders] = useState(() => {
    try {
      const savedOrders = localStorage.getItem("stylehub_orders");
      if (savedOrders && savedOrders !== "undefined") {
        return JSON.parse(savedOrders);
      }
    } catch (e) {
      console.error("OrderContext parsing error:", e);
    }
    // Prepopulate with mock orders for the admin stats & reports
    const mockOrders = [
      {
        id: "ORD-928173",
        customerId: "c1",
        customerName: "Aarav Sharma",
        email: "aarav@gmail.com",
        phone: "+977 9851012345",
        address: "Jawaharlal Nehru Marg, New Delhi",
        city: "Delhi",
        postalCode: "110002",
        items: [
          { id: "m1", name: "Classic Wool Blend Overcoat", price: 18999, quantity: 1, selectedSize: "L", selectedColor: "#2C3E50" },
          { id: "a4", name: "Ribbed Wool Knit Beanie", price: 2499, quantity: 1, selectedSize: "One Size", selectedColor: "#BDC3C7" }
        ],
        subtotal: 21498,
        shipping: 0.00,
        tax: 1720,
        total: 23218,
        status: "Delivered",
        date: "2026-05-18",
        estimatedDelivery: "2026-05-23"
      },
      {
        id: "ORD-417283",
        customerId: "c1",
        customerName: "Aarav Sharma",
        email: "aarav@gmail.com",
        phone: "+977 9851012345",
        address: "Durbar Marg",
        city: "Kathmandu",
        postalCode: "44600",
        items: [
          { id: "w5", name: "Chiffon Floral Summer Blouse", price: 4499, quantity: 2, selectedSize: "M", selectedColor: "#FDEDEC" }
        ],
        subtotal: 8998,
        shipping: 1000,
        tax: 720,
        total: 10718,
        status: "Shipped",
        date: "2026-05-28",
        estimatedDelivery: "2026-06-03"
      },
      {
        id: "ORD-827361",
        customerId: "c2",
        customerName: "Anjali Gupta",
        email: "anjali@yahoo.com",
        phone: "+977 9801054321",
        address: "New Baneshwor",
        city: "Kathmandu",
        postalCode: "44600",
        items: [
          { id: "m2", name: "Slim Fit Stretch Denim Jacket", price: 7999, quantity: 1, selectedSize: "M", selectedColor: "#3498DB" }
        ],
        subtotal: 7999,
        shipping: 1000,
        tax: 640,
        total: 9639,
        status: "Packed",
        date: "2026-05-30",
        estimatedDelivery: "2026-06-05"
      },
      {
        id: "ORD-192837",
        customerId: "c3",
        customerName: "Rohan Shrestha",
        email: "rohan@outlook.com",
        phone: "+91 9876543210",
        address: "Patan Durbar Square",
        city: "Lalitpur",
        postalCode: "44700",
        items: [
          { id: "w2", name: "Oversized Cashmere Turtleneck", price: 14999, quantity: 1, selectedSize: "S", selectedColor: "#F5CBA7" },
          { id: "a1", name: "Italian Leather Minimalist Wallet", price: 3499, quantity: 2, selectedSize: "One Size", selectedColor: "#6E2C00" }
        ],
        subtotal: 21997,
        shipping: 0.00,
        tax: 1760,
        total: 23757,
        status: "Processing",
        date: "2026-05-31",
        estimatedDelivery: "2026-06-05"
      }
    ];
    try {
      localStorage.setItem("stylehub_orders", JSON.stringify(mockOrders));
    } catch (e) {
      console.error(e);
    }
    return mockOrders;
  });

  useEffect(() => {
    try {
      localStorage.setItem("stylehub_orders", JSON.stringify(orders));
    } catch (e) {
      console.error(e);
    }
  }, [orders]);

  const createOrder = (customerData, cartItems, subtotal, shipping, tax, total) => {
    const orderId = "ORD-" + Math.floor(100000 + Math.random() * 900000);
    
    // Estimate delivery date: 5 days from now
    const deliveryDate = new Date();
    deliveryDate.setDate(deliveryDate.getDate() + 5);
    const estimatedDeliveryStr = deliveryDate.toISOString().split("T")[0];

    const newOrder = {
      id: orderId,
      customerId: customerData.id,
      customerName: customerData.name,
      email: customerData.email,
      phone: customerData.phone,
      address: customerData.address,
      city: customerData.city,
      postalCode: customerData.postalCode,
      items: cartItems,
      subtotal,
      shipping,
      tax,
      total,
      status: "Processing",
      date: new Date().toISOString().split("T")[0],
      estimatedDelivery: estimatedDeliveryStr
    };

    setOrders((prevOrders) => [newOrder, ...prevOrders]);
    
    // Update AuthContext metrics for customer
    updateCustomerStats(customerData.id, total);

    return newOrder;
  };

  const updateOrderStatus = (orderId, newStatus) => {
    setOrders((prevOrders) =>
      prevOrders.map((order) =>
        order.id === orderId ? { ...order, status: newStatus } : order
      )
    );
  };

  const getCustomerOrders = (customerId) => {
    return orders.filter((order) => order.customerId === customerId);
  };

  return (
    <OrderContext.Provider
      value={{
        orders,
        createOrder,
        updateOrderStatus,
        getCustomerOrders
      }}
    >
      {children}
    </OrderContext.Provider>
  );
};
