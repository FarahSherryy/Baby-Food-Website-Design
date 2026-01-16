import { createRoot } from "react-dom/client";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import App from "./app/App";
import { CartPage } from "./app/pages/CartPage";
import { CheckoutPage } from "./app/pages/CheckoutPage";
import { AdminLogin } from "./app/pages/AdminLogin";
import { AdminDashboard } from "./app/pages/AdminDashboard";
import "./styles/index.css";


createRoot(document.getElementById("root")!).render(
  <Router>
    <Routes>
      {/* Public Routes */}
      <Route path="/" element={<App />} />
      <Route path="/cart" element={<CartPage />} />
      <Route path="/checkout" element={<CheckoutPage />} />
      
      {/* Admin Routes */}
      <Route path="/admin" element={<AdminLogin />} />
      <Route path="/admin/dashboard" element={<AdminDashboard />} />
    </Routes>
  </Router>
);