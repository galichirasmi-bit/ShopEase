<<<<<<< HEAD

import { useCart } from "../context/CartContext";
import { Link } from "react-router-dom";

function Cart() {
  const {
    cart,
    updateQuantity,
    removeFromCart,
    totalPrice
  } = useCart();

  return (
    <section className="cart-section">
      <h2>Your Shopping Cart 🛒</h2>
      <p className="subtitle">Review your selected products.</p>

      {cart.length === 0 ? (
        <div className="empty-cart">
          <h3>Your cart is empty!</h3>
          <p>Looks like you haven't added anything yet.</p>
          <Link to="/products" className="shop-button">
            Start Shopping →
          </Link>
        </div>
      ) : (
        <>
          <div className="cart-list">
            {cart.map((item) => (
              <div className="cart-item" key={item.id}>
                <img
                  src={item.image}
                  alt={item.name}
                  className="cart-product-image"
                />

                <div className="cart-product-info">
                  <h3>{item.name}</h3>
                  <p>₹{item.price}</p>

                  <div className="quantity-controls">
                    <button onClick={() => updateQuantity(item.id, -1)}>
                      −
                    </button>

                    <span>{item.quantity}</span>

                    <button onClick={() => updateQuantity(item.id, 1)}>
                      +
                    </button>
                  </div>
                </div>

                <button
                  className="remove-button"
                  onClick={() => removeFromCart(item.id)}
                >
                  Remove
                </button>
              </div>
            ))}
          </div>

          <div className="cart-summary">
            <h3>Order Summary</h3>
            <p>
              Subtotal:
              <strong> ₹{totalPrice}</strong>
            </p>
            <p>
              Delivery:
              <strong> Free</strong>
            </p>
            <h2>Total: ₹{totalPrice}</h2>

            <Link to="/checkout" className="checkout-button">
              Proceed to Checkout →
            </Link>
          </div>
        </>
      )}
    </section>
  );
}

export default Cart;
=======

import { useCart } from "../context/CartContext";
import { Link } from "react-router-dom";

function Cart() {
  const {
    cart,
    updateQuantity,
    removeFromCart,
    totalPrice
  } = useCart();

  return (
    <section className="cart-section">
      <h2>Your Shopping Cart 🛒</h2>
      <p className="subtitle">Review your selected products.</p>

      {cart.length === 0 ? (
        <div className="empty-cart">
          <h3>Your cart is empty!</h3>
          <p>Looks like you haven't added anything yet.</p>
          <Link to="/products" className="shop-button">
            Start Shopping →
          </Link>
        </div>
      ) : (
        <>
          <div className="cart-list">
            {cart.map((item) => (
              <div className="cart-item" key={item.id}>
                <img
                  src={item.image}
                  alt={item.name}
                  className="cart-product-image"
                />

                <div className="cart-product-info">
                  <h3>{item.name}</h3>
                  <p>₹{item.price}</p>

                  <div className="quantity-controls">
                    <button onClick={() => updateQuantity(item.id, -1)}>
                      −
                    </button>

                    <span>{item.quantity}</span>

                    <button onClick={() => updateQuantity(item.id, 1)}>
                      +
                    </button>
                  </div>
                </div>

                <button
                  className="remove-button"
                  onClick={() => removeFromCart(item.id)}
                >
                  Remove
                </button>
              </div>
            ))}
          </div>

          <div className="cart-summary">
            <h3>Order Summary</h3>
            <p>
              Subtotal:
              <strong> ₹{totalPrice}</strong>
            </p>
            <p>
              Delivery:
              <strong> Free</strong>
            </p>
            <h2>Total: ₹{totalPrice}</h2>

            <Link to="/checkout" className="checkout-button">
              Proceed to Checkout →
            </Link>
          </div>
        </>
      )}
    </section>
  );
}

export default Cart;
>>>>>>> origin/main
