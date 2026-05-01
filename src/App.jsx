import { useState, useEffect } from "react";
import ProductList from "./components/ProductList";
import Login from "./components/Login";
import { FaShoppingCart, FaStore } from "react-icons/fa";

function App() {
  const [page, setPage] = useState("products");
  const [search, setSearch] = useState("");

  const [cart, setCart] = useState(() => {
    const saved = localStorage.getItem("cart");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  // ADD TO CART
  const addToCart = (product) => {
    setCart((prev) => {
      const exist = prev.find((item) => item.id === product.id);

      if (exist) {
        return prev.map((item) =>
          item.id === product.id
            ? { ...item, qty: item.qty + 1 }
            : item
        );
      }

      return [...prev, { ...product, qty: 1 }];
    });
  };

  const increaseQty = (id) => {
    setCart(cart.map(item =>
      item.id === id ? { ...item, qty: item.qty + 1 } : item
    ));
  };

  const decreaseQty = (id) => {
    setCart(cart
      .map(item =>
        item.id === id ? { ...item, qty: item.qty - 1 } : item
      )
      .filter(item => item.qty > 0)
    );
  };

  const removeItem = (id) => {
    setCart(cart.filter(item => item.id !== id));
  };

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );

  // PAYMENT (will work only after adding real Razorpay key + backend)
  const handlePayment = async () => {
    try {
      const res = await fetch("http://localhost:5000/create-order", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ amount: total }),
      });

      const data = await res.json();

      const options = {
        key: "YOUR_KEY_ID", // 🔴 replace this
        amount: data.amount,
        currency: "INR",
        name: "MyStore",
        description: "Order Payment",
        order_id: data.id,
        handler: function () {
          alert("Payment Successful ✅");
        },
        theme: { color: "#3399cc" },
      };

      const rzp = new window.Razorpay(options);
      rzp.open();

    } catch (error) {
      alert("Payment Failed ❌");
    }
  };

  return (
    <div>

      {/* NAVBAR */}
      <nav style={{
        background: "#111",
        color: "white",
        padding: "15px 30px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center"
      }}>

        <h2
          style={{ display: "flex", gap: "8px", cursor: "pointer" }}
          onClick={() => setPage("products")}
        >
          <FaStore /> MyStore
        </h2>

        <input
          type="text"
          placeholder="Search..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{ width: "40%", padding: "8px" }}
        />

        <div style={{ display: "flex", gap: "20px" }}>
          <span onClick={() => setPage("login")} style={{ cursor: "pointer" }}>
            Login
          </span>

          <span onClick={() => setPage("cart")} style={{ cursor: "pointer" }}>
            <FaShoppingCart /> ({cart.length})
          </span>
        </div>
      </nav>

      {/* PAGES */}
      <div style={{ padding: "20px" }}>

        {page === "products" && (
          <ProductList search={search} addToCart={addToCart} />
        )}

        {/* ✅ FIXED LOGIN */}
        {page === "login" && (
          <Login goHome={() => setPage("products")} />
        )}

        {page === "cart" && (
          <div>
            <h2>Cart</h2>

            {cart.length === 0 ? (
              <p>Cart is empty</p>
            ) : (
              <>
                {cart.map((item) => (
                  <div key={item.id} style={{
                    border: "1px solid #ccc",
                    margin: "10px 0",
                    padding: "10px",
                    display: "flex",
                    justifyContent: "space-between"
                  }}>

                    <div style={{ display: "flex", gap: "10px" }}>
                      <img src={item.image} width="80" />
                      <div>
                        <h4>{item.name}</h4>
                        <p>₹{item.price}</p>
                      </div>
                    </div>

                    <div>
                      <button onClick={() => decreaseQty(item.id)}>➖</button>
                      {item.qty}
                      <button onClick={() => increaseQty(item.id)}>➕</button>
                    </div>

                    <button onClick={() => removeItem(item.id)}>
                      Remove
                    </button>

                  </div>
                ))}

                <h3>Total: ₹{total}</h3>

                <button
                  onClick={handlePayment}
                  style={{
                    marginTop: "15px",
                    padding: "10px",
                    background: "green",
                    color: "white",
                    border: "none",
                    cursor: "pointer"
                  }}
                >
                  Pay Now 💳
                </button>
              </>
            )}
          </div>
        )}

      </div>

    </div>
  );
}

export default App;