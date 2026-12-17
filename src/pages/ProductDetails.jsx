
import { useParams, Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

function ProductDetails() {
  const { id } = useParams();
  const { addToCart } = useCart();

  const products = [
    {
      id: 1,
      name: "Wireless Headphones",
      price: 1999,
      category: "Electronics",
      image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600",
      description: "Enjoy clear sound and a comfortable listening experience."
    },
    {
      id: 2,
      name: "Smart Watch",
      price: 2499,
      category: "Electronics",
      image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600",
      description: "Stay connected and keep track of your daily activities."
    },
    {
      id: 3,
      name: "Casual Sneakers",
      price: 1499,
      category: "Fashion",
      image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600",
      description: "Step out in style with comfortable everyday sneakers."
    },
    {
      id: 4,
      name: "Travel Backpack",
      price: 999,
      category: "Fashion",
      image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600",
      description: "A practical backpack for your everyday needs and travels."
    },
    {
      id: 5,
      name: "Coffee Mug",
      price: 399,
      category: "Home",
      image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=600",
      description: "Enjoy your favourite coffee or tea in this stylish mug."
    },
    {
      id: 6,
      name: "Desk Lamp",
      price: 799,
      category: "Home",
      image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=600",
      description: "Brighten your workspace with a simple and elegant desk lamp."
    }
  ];

  const product = products.find(
    (item) => item.id === Number(id)
  );

  if (!product) {
    return <h2>Product not found</h2>;
  }

  return (
    <section className="product-details">
      <div className="details-image">
        <img src={product.image} alt={product.name} />
      </div>

      <div className="details-info">
        <p className="tagline">{product.category}</p>
        <h2>{product.name}</h2>
        <h3 className="price">₹{product.price}</h3>

        <p>{product.description}</p>

        <button onClick={() => addToCart(product)}>
          Add to Cart 🛒
        </button>

        <br /><br />

        <Link to="/products">← Back to Products</Link>
      </div>
    </section>
  );
}

export default ProductDetails;
