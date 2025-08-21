import { useEffect, useState } from "react";
import { data } from "react-router-dom";

export default function ProductList() {

    const [products, setproducts] = useState([]);
    const [cart, setcart] = useState(() => {
        const saved = localStorage.getItem("cart");
        return saved ? JSON.parse(saved) : [];

    });

    useEffect(() => {
        fetch("http://127.0.0.1:8000/api/products")
            .then((res) => res.json())
            .then((data) => setproducts(data))
            .catch((err) => console.error(err));
    }, []);

    useEffect(() => {
        localStorage.setItem("cart", JSON.stringify(cart));

    }, [cart]);

    const addToCart = (products) => {
        setcart((prev => [...prev, products]));
        alert(`${products.name} added to cart!`)
    }

    return (
        <div style={{ padding: "20px" }}>
            <h1>Explore Products</h1>
            <div
                style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))",
                    gap: "16px",
                }}
            >
                {products.map((product) => (
                   <div
  key={product.id}
  style={{
    background: "rgba(255, 255, 255, 1)",
    border: "1px solid #f0ececff",
    borderRadius: "12px",
    boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
    overflow: "hidden",
    padding: "14px",
    textAlign: "center",
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-between",
    transition: "transform 0.3s ease, box-shadow 0.3s ease", // smooth effect
  }}
  className="product-card"
>
  <div>
    <img
      src={product.image}
      alt={product.name}
      style={{
        width: "100%",
        height: "180px",
        objectFit: "cover",
        borderRadius: "8px",
        transition: "transform 0.4s ease",
      }}
      className="product-img"
    />
    <h3>{product.name}</h3>
    <p>{product.details}</p>
    <p style={{ fontWeight: "bold", color: "rgb(32, 31, 31)" }}>₹{product.price}</p>
    <div style={{ color: "#f8c51c" }}>
      {"★".repeat(product.rating) + "☆".repeat(5 - product.rating)}
    </div>
  </div>

  {/* button always at bottom */}
  <button
    style={{
      marginTop: "auto",
      padding: "8px 12px",
      background: "#161718ff",
      color: "white",
      border: "none",
      borderRadius: "20px",
      cursor: "pointer",
      transition: "background 0.3s ease, transform 0.2s ease",
    }}
    className="cart-btn"
    onClick={() => addToCart(product)}
  >
    Add to Cart
  </button>
</div>

                ))}
            </div>
        </div>
    );



}
