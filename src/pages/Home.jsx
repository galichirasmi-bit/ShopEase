
import { Link } from "react-router-dom";

function Home() {
  return (
    <>
      <section className="hero" id="home">
        <div className="hero-content">
          <p className="tagline">WELCOME TO SHOPEASE</p>

          <h1>
            Discover Your
            <br />
            Perfect Style.
          </h1>

          <p>
            Explore amazing collections, discover your
            favourites and enjoy shopping at prices you'll love.
          </p>

          <Link to="/products" className="shop-button">
            Shop Now →
          </Link>

          <div className="hero-highlights">
            <span>✓ Quality Products</span>
            <span>✓ Great Prices</span>
            <span>✓ Easy Shopping</span>
          </div>
        </div>

        <div className="hero-visual">
          <img
            src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=900"
            alt="Modern shopping store"
          />
        </div>
      </section>

      <section className="home-intro">
        <p className="tagline">WHY SHOP WITH US?</p>
        <h2>Shopping Made Simple.</h2>
        <p>
          Discover products you love, all in one place.
        </p>

        <div className="benefit-grid">
          <div className="benefit-card">
            <span>🛍️</span>
            <h3>Wide Collection</h3>
            <p>Explore products across different categories.</p>
          </div>

          <div className="benefit-card">
            <span>💜</span>
            <h3>Easy Shopping</h3>
            <p>A simple and convenient shopping experience.</p>
          </div>

          <div className="benefit-card">
            <span>✨</span>
            <h3>Great Experience</h3>
            <p>Find your favourite products with ease.</p>
          </div>
        </div>
      </section>
    </>
  );
}

export default Home;
