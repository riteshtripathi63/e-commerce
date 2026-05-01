import Rating from "./Rating";
import Login from "./Login";
import  Footer from "./Footer";

export default function ProductCard({ product, addToCart }) {
  return (
    <div style={{
      border: "1px solid #ddd",
      padding: "10px",
      borderRadius: "8px"
    }}>

      <img
        src={product.image}
        style={{ width: "100%", height: "150px", objectFit: "cover" }}
      />

      <h3>{product.name}</h3>
      <p>₹{product.price}</p>

      <Rating value={product.rating} />

      <button
        onClick={() => addToCart(product)}
        style={{
          width: "100%",
          padding: "8px",
          background: "#007bff",
          color: "white",
          border: "none",
          borderRadius: "5px",
          cursor: "pointer",
          marginTop: "10px",
          transition: "0.3s"
        }}
        onMouseOver={(e) => e.target.style.background = "#0056b3"}
        onMouseOut={(e) => e.target.style.background = "#007bff"}
      >
        Add to Cart
      </button>

    </div>
  );
}