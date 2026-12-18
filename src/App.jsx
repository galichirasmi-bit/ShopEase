
<<<<<<< HEAD
import { HashRouter, Routes, Route, Link } from "react-router-dom";

=======
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
>>>>>>> origin/main
import Checkout from "./pages/Checkout";
import Home from "./pages/Home";
import Products from "./pages/Products";
import ProductDetails from "./pages/ProductDetails";
import Cart from "./pages/Cart";
import About from "./pages/About";

import { CartProvider, useCart } from "./context/CartContext";
import "./App.css";

function AppContent() {
  const { totalItems } = useCart();

  return (
    <div className="app">
      <header className="navbar">
        <h2 className="logo">
          ShopEase<span>.</span>
        </h2>

        <nav>
          <Link to="/">Home</Link>
          <Link to="/products">Products</Link>
          <Link to="/about">About</Link>
        </nav>

        <Link to="/cart" className="cart-button">
          🛒 Cart ({totalItems})
        </Link>
      </header>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<Products />} />
        <Route path="/products/:id" element={<ProductDetails />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/about" element={<About />} />
        <Route path="/checkout" element={<Checkout />} />
      </Routes>

      <footer>
        <h2>ShopEase.</h2>
        <p>Your one-stop destination for smart shopping.</p>
        <p>© 2026 ShopEase. All rights reserved.</p>
      </footer>
    </div>
  );
}

function App() {
  return (
    <CartProvider>
<<<<<<< HEAD
      <HashRouter>
        <AppContent />
      </HashRouter>
=======
      <BrowserRouter>
        <AppContent />
      </BrowserRouter>
>>>>>>> origin/main
    </CartProvider>
  );
}

export default App;
