
import { useState } from "react";
import { useCart } from "../context/CartContext";
import { Link } from "react-router-dom";

function Products() {
  const { addToCart } = useCart();

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const products = [
    {
      id: 1,
      name: "Wireless Headphones",
      price: 1999,
      category: "Electronics",
      image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600"
    },
    {
      id: 2,
      name: "Smart Watch",
      price: 2499,
      category: "Electronics",
      image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600"
    },
    {
      id: 3,
      name: "Casual Sneakers",
      price: 1499,
      category: "Fashion",
      image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600"
    },
    {
      id: 4,
      name: "Travel Backpack",
      price: 999,
      category: "Fashion",
      image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600"
    },
    {
      id: 5,
      name: "Coffee Mug",
      price: 399,
      category: "Home",
      image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=600"
    },
    {
      id: 6,
      name: "Desk Lamp",
      price: 799,
      category: "Home",
      image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=600"
    }
  ];

  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      category === "All" || product.category === category;

    return matchesSearch && matchesCategory;
  });

  return (
    <section className="products-section">
      <p className="tagline">OUR COLLECTION</p>
      <h2>Explore Our Products</h2>
      <p className="subtitle">
        Find something special for yourself.
      </p>

      <input
        type="text"
        placeholder="🔍 Search products..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="search-input"
      />

      <div className="category-filters">
        {["All", "Electronics", "Fashion", "Home"].map((item) => (
          <button
            key={item}
            onClick={() => setCategory(item)}
            className={category === item ? "active-category" : ""}
          >
            {item}
          </button>
        ))}
      </div>

      <div className="product-grid">
        {filteredProducts.length > 0 ? (
          filteredProducts.map((product) => (
            <div className="product-card" key={product.id}>
              <Link
                to={`/products/${product.id}`}
                className="product-photo-link"
              >
                <img
                  src={product.image}
                  alt={product.name}
                  className="product-photo"
                />
              </Link>

              <p className="category-label">{product.category}</p>

              <h3>{product.name}</h3>

              <p className="price">₹{product.price}</p>

              <Link to={`/products/${product.id}`} className="details-link">
                View Details →
              </Link>

              <button onClick={() => addToCart(product)}>
                Add to Cart
              </button>
            </div>
          ))
        ) : (
          <p>No products found!</p>
        )}
      </div>
    </section>
  );
}

export default Products;
