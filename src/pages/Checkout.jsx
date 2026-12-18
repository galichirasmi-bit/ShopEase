<<<<<<< HEAD

import { useState } from "react";
import { useCart } from "../context/CartContext";
import { Link } from "react-router-dom";

function Checkout() {
  const { cart, totalPrice, clearCart } = useCart();
  const [orderPlaced, setOrderPlaced] = useState(false);

  const handleSubmit = (e) => {
  e.preventDefault();
  clearCart();
  setOrderPlaced(true);
};
  if (orderPlaced) {
    return (
      <section className="products-section">
        <h2>🎉 Order Placed Successfully!</h2>
        <p>Thank you for shopping with ShopEase.</p>
        <Link to="/products">Continue Shopping</Link>
      </section>
    );
  }

  if (cart.length === 0) {
    return (
      <section className="products-section">
        <h2>Your cart is empty!</h2>
        <Link to="/products">Continue Shopping</Link>
      </section>
    );
  }

  

  return (
    <section className="products-section">
      <h2>Checkout</h2>
      <p className="subtitle">Complete your order details</p>

      <form className="checkout-form" onSubmit={handleSubmit}>
        <h3>Customer Details</h3>

        <input
          type="text"
          placeholder="Full Name"
          required
        />

        <input
          type="email"
          placeholder="Email Address"
          required
        />

        <input
          type="tel"
          placeholder="Phone Number"
          required
        />

        <textarea
          placeholder="Delivery Address"
          rows="4"
          required
        />

        <h3>Order Summary</h3>

        {cart.map((item) => (
          <p key={item.id}>
            {item.name} × {item.quantity} — ₹
            {item.price * item.quantity}
          </p>
        ))}

        <h2>Total: ₹{totalPrice}</h2>

        <button type="submit">
          Place Order
        </button>
      </form>
    </section>
  );
}

export default Checkout;
=======

import { useState } from "react";
import { useCart } from "../context/CartContext";
import { Link } from "react-router-dom";

function Checkout() {
  const { cart, totalPrice, clearCart } = useCart();
  const [orderPlaced, setOrderPlaced] = useState(false);

  const handleSubmit = (e) => {
  e.preventDefault();
  clearCart();
  setOrderPlaced(true);
};
  if (orderPlaced) {
    return (
      <section className="products-section">
        <h2>🎉 Order Placed Successfully!</h2>
        <p>Thank you for shopping with ShopEase.</p>
        <Link to="/products">Continue Shopping</Link>
      </section>
    );
  }

  if (cart.length === 0) {
    return (
      <section className="products-section">
        <h2>Your cart is empty!</h2>
        <Link to="/products">Continue Shopping</Link>
      </section>
    );
  }

  

  return (
    <section className="products-section">
      <h2>Checkout</h2>
      <p className="subtitle">Complete your order details</p>

      <form className="checkout-form" onSubmit={handleSubmit}>
        <h3>Customer Details</h3>

        <input
          type="text"
          placeholder="Full Name"
          required
        />

        <input
          type="email"
          placeholder="Email Address"
          required
        />

        <input
          type="tel"
          placeholder="Phone Number"
          required
        />

        <textarea
          placeholder="Delivery Address"
          rows="4"
          required
        />

        <h3>Order Summary</h3>

        {cart.map((item) => (
          <p key={item.id}>
            {item.name} × {item.quantity} — ₹
            {item.price * item.quantity}
          </p>
        ))}

        <h2>Total: ₹{totalPrice}</h2>

        <button type="submit">
          Place Order
        </button>
      </form>
    </section>
  );
}

export default Checkout;
>>>>>>> origin/main
