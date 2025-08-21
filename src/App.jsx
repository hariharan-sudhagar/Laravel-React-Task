import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import { FaShoppingCart } from "react-icons/fa";
import ProductList from "./components/Product";
import Cart from "./components/Cart";
import { CartProvider, CartContext } from "./CartContext.jsx";
import { useContext } from "react";

function Navbar() {
  const { cart } = useContext(CartContext);

  // total quantity instead of just cart.length
  
const cartCount = cart.reduce((sum, item) => sum + (item.quantity || 1), 0);

  return (
    <nav
      style={{
        padding: "10px",
        background: "#191717ff",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        borderRadius: "3px",
      }}
    >
      {/* Left side - Logo */}
      <Link
        to="/"
        style={{
          color: "white",
          fontWeight: "bold",
          textDecoration: "none",
          fontSize: "20px",
        }}
      >
        Tech Store
      </Link>

      {/* Middle/Right side - Navigation Links */}
      <div style={{ display: "flex", gap: "15px", alignItems: "center" }}>
        <Link
          to="/login"
          style={{ color: "white", textDecoration: "none" }}
        >
          Login
        </Link>
        <Link
          to="/contact"
          style={{ color: "white", textDecoration: "none" }}
        >
          Contact
        </Link>

        {/* Cart Icon */}
        <Link
          to="/cart"
          style={{ color: "white", position: "relative", textDecoration: "none" }}
        >
          <FaShoppingCart size={24} />
          {cartCount > 0 && (
            <span
              style={{
                position: "absolute",
                top: "-5px",
                right: "-10px",
                background: "red",
                color: "white",
                borderRadius: "50%",
                padding: "2px 6px",
                fontSize: "12px",
              }}
            >
              {cartCount}
            </span>
          )}
        </Link>
      </div>
    </nav>
  );
}

export default function App() {
  return (
    <CartProvider>
      <Router>
        <Navbar />
        <Routes>
          <Route path="/" element={<ProductList />} />
          <Route path="/cart" element={<Cart />} />
        </Routes>
      </Router>
    </CartProvider>
  );
}
