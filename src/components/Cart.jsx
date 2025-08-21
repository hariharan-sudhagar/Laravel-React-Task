import { useState } from "react";

export default function Cart() {
    const [cart, setCart] = useState(() => {
        const saved = localStorage.getItem("cart");
        return saved ? JSON.parse(saved) : [];
    });

    // Increase quantity
    const increaseQty = (index) => {
        const updated = [...cart];
        updated[index].quantity = (updated[index].quantity || 1) + 1;
        setCart(updated);
        localStorage.setItem("cart", JSON.stringify(updated));
    };

    // Decrease quantity (min 1)
    const decreaseQty = (index) => {
        const updated = [...cart];
        if ((updated[index].quantity || 1) > 1) {
            updated[index].quantity -= 1;
            setCart(updated);
            localStorage.setItem("cart", JSON.stringify(updated));
        }
    };

    const removeFromCart = (index) => {
        const updated = [...cart];
        updated.splice(index, 1);
        setCart(updated);
        localStorage.setItem("cart", JSON.stringify(updated));
    };

    // Calculate total price
    const getTotal = () => {
        return cart.reduce(
            (sum, item) => sum + item.price * (item.quantity || 1),
            0
        );
    };

    // Handle purchase
    const handlePurchase = () => {
        alert(`Purchase successful! Total: ₹${getTotal()}`);
        setCart([]);
        localStorage.removeItem("cart");
    };

    return (
        <div style={{ padding: "20px" }}>
            <h1>Your Cart</h1>
            {cart.length === 0 ? (
                <p>No items in cart</p>
            ) : (
                <div>
                    {cart.map((item, index) => (
                        <div
                            key={index}
                            style={{
                                display: "grid",
                                gridTemplateColumns: "1fr auto auto", // 3 columns: left info, qty controls, remove btn
                                alignItems: "center",
                                gap: "15px",
                                padding: "10px",
                                borderBottom: "1px solid #ddd",
                            }}
                        >
                            {/* Left side (image + name + price) */}
                            <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                                <img
                                    src={item.image}
                                    alt={item.name}
                                    style={{ width: "60px", height: "60px", borderRadius: "8px" }}
                                />
                                <div>
                                    <h4 style={{ margin: 0 }}>{item.name}</h4>
                                    <p style={{ margin: 0 }}>₹{item.price}</p>
                                </div>
                            </div>

                            {/* Quantity Controls (always centered) */}
                            <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                                <button
                                    onClick={() => decreaseQty(index)}
                                    style={{
                                        padding: "5px 10px",
                                        borderRadius: "6px",
                                        border: "1px solid blck",
                                        background: "white",
                                        color: "black",
                                        cursor: "pointer",
                                    }}
                                >
                                    -
                                </button>
                                <span>{item.quantity || 1}</span>
                                <button
                                    onClick={() => increaseQty(index)}
                                    style={{
                                        padding: "5px 10px",
                                        borderRadius: "6px",
                                        border: "1px solid blck",
                                        background: "white",
                                        color: "black",
                                        cursor: "pointer",
                                    }}
                                >
                                    +
                                </button>
                            </div>

                            {/* Remove Button */}
                            <button
                                onClick={() => removeFromCart(index)}
                                style={{
                                    padding: "6px 10px",
                                    background: "white",
                                    color: "black",
                                    border: "1px solid blck",
                                    borderRadius: "6px",
                                    cursor: "pointer",
                                }}
                            >
                                Remove
                            </button>
                        </div>

                    ))}

                    {/* Purchase Section */}
                    <div style={{ marginTop: "20px", textAlign: "right" }}>
                        <h2>Total: ₹{getTotal()}</h2>
                        <button
                            onClick={handlePurchase}
                            style={{
                                padding: "10px 20px",
                                background: "rgb(32, 31, 31)",
                                color: "white",
                                border: "none",
                                borderRadius: "8px",
                                cursor: "pointer",
                                fontSize: "16px",
                            }}
                        >
                            Purchase
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}
