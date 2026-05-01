import { useEffect, useState } from "react";
import ProductCard from "./ProductCard";

export default function ProductList({ search, addToCart }) {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch("https://api.escuelajs.co/api/v1/products")
      .then(res => res.json())
      .then(data => {
        const formatted = data.map(item => ({
          id: item.id,
          name: item.title,
          price: item.price,
          image: item.images[0],
          rating: Math.floor(Math.random() * 5) + 1
        }));
        setProducts(formatted);
      });
  }, []);

  const filtered = products.filter(p =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{
      display: "grid",
      gridTemplateColumns: "repeat(4,1fr)",
      gap: "10px"
    }}>
      {filtered.map(p => (
        <ProductCard key={p.id} product={p} addToCart={addToCart} />
      ))}
    </div>
  );
}