import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <main>
   

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1>Welcome to ShopEase</h1>
          <p>Discover top-quality products at unbeatable prices. Shop now and enjoy fast, reliable delivery!</p>
          <Link to="/products" className="cta-button">Start Shopping</Link>
        </div>
      </section>

      {/* Categories Section */}
      <section className="categories">
        <h2>Shop by Category</h2>
        <div className="category-grid">
          <Link to="/products?category=gadgets" className="category-card">
            <img src="https://source.unsplash.com/random/300x200/?gadgets" alt="Gadgets" />
            <h3>Gadgets</h3>
          </Link>
          <Link to="/products?category=fashion" className="category-card">
            <img src="https://source.unsplash.com/random/300x200/?fashion" alt="Fashion" />
            <h3>Fashion</h3>
          </Link>
          <Link to="/products?category=home" className="category-card">
            <img src="https://source.unsplash.com/random/300x200/?home" alt="Home" />
            <h3>Home & Living</h3>
          </Link>
          <Link to="/products?category=toys" className="category-card">
            <img src="https://source.unsplash.com/random/300x200/?toys" alt="Toys" />
            <h3>Toys</h3>
          </Link>
        </div>
      </section>

      {/* Featured Products Section */}
      <section className="featured-products">
        <h2>Featured Products</h2>
        <div className="product-grid">
          <div className="product-card">
            <img src="https://source.unsplash.com/random/300x300/?gadget" alt="Premium Gadget" />
            <h3>Premium Gadget</h3>
            <p>$49.99</p>
            <Link to="/products" className="cta-button small">View Details</Link>
          </div>
          <div className="product-card">
            <img src="https://source.unsplash.com/random/300x300/?fashion" alt="Stylish Apparel" />
            <h3>Stylish Apparel</h3>
            <p>$29.99</p>
            <Link to="/products" className="cta-button small">View Details</Link>
          </div>
          <div className="product-card">
            <img src="https://source.unsplash.com/random/300x300/?home" alt="Home Essential" />
            <h3>Home Essential</h3>
            <p>$19.99</p>
            <Link to="/products" className="cta-button small">View Details</Link>
          </div>
          <div className="product-card">
            <img src="https://source.unsplash.com/random/300x300/?electronics" alt="Smart Device" />
            <h3>Smart Device</h3>
            <p>$79.99</p>
            <Link to="/products" className="cta-button small">View Details</Link>
          </div>
        </div>
      </section>

      

      {/* Newsletter Signup Section */}
      <section className="newsletter">
        <h2>Join Our Newsletter</h2>
        <p>Subscribe to get the latest deals and updates delivered to your inbox.</p>
        <form className="newsletter-form">
          <label htmlFor="email">Email:</label>
          <input type="email" id="email" name="email" required />
          <button type="submit" className="cta-button">Subscribe</button>
        </form>
      </section>
    </main>
  );
};

export default Home;