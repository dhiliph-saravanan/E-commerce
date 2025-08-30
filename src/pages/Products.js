import { useState, useEffect, useContext } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { CartContext } from '../context/CartContext';

const Products = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [searchQuery, setSearchQuery] = useState('');
  const { addToCart } = useContext(CartContext);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [notification, setNotification] = useState('');

  useEffect(() => {
    fetch('https://dummyjson.com/products')
      .then(res => res.json())
      .then(data => {
        setProducts(data.products);
        setLoading(false);
      })
      .catch(error => {
        console.error(error);
        setLoading(false);
      });
  }, []);

  // Show notification and hide after 3 seconds
  const handleAddToCart = (product) => {
    addToCart(product);
    setNotification(`${product.title} added to cart!`);
    setTimeout(() => setNotification(''), 3000);
  };

  // Get category from URL query parameter
  const selectedCategory = searchParams.get('category') || 'all';

  // Category mapping to filter API categories
  const categoryMapping = {
    all: () => true,
    gadgets: (cat) => ['smartphones', 'laptops', 'mobile-accessories'].includes(cat),
    fashion: (cat) => ['mens-shirts', 'mens-shoes', 'womens-dresses', 'womens-shoes', 'womens-bags', 'womens-jewellery', 'tops', 'sunglasses', 'mens-watches', 'womens-watches'].includes(cat),
    home: (cat) => ['home-decoration', 'furniture', 'kitchen-accessories', 'lighting'].includes(cat),
    toys: (cat) => ['groceries', 'sports-accessories', 'vehicle', 'motorcycle'].includes(cat),
  };

  // Filter products based on category and search query
  const filteredProducts = products.filter(product => 
    categoryMapping[selectedCategory](product.category) &&
    product.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Handle category selection
  const handleCategoryChange = (category) => {
    setSearchParams({ category });
    setSearchQuery('');
  };

  // Handle search input
  const handleSearch = (e) => {
    setSearchQuery(e.target.value);
  };

  if (loading) {
    return <p>Loading products...</p>;
  }

  return (
    <main className="products">
      <h1>Our Products</h1>
      {notification && (
        <div className="notification">
          {notification}
        </div>
      )}
      {/* Filter and Search Section */}
      <div className="products-controls">
        <div className="category-filter">
          <h3>Categories</h3>
          <ul>
            <li>
              <button 
                className={selectedCategory === 'all' ? 'active' : ''} 
                onClick={() => handleCategoryChange('all')}
              >
                All
              </button>
            </li>
            <li>
              <button 
                className={selectedCategory === 'gadgets' ? 'active' : ''} 
              
               
                onClick={() => handleCategoryChange('gadgets')}
              >
                Gadgets
              </button>
            </li>
            <li>
              <button 
                className={selectedCategory === 'fashion' ? 'active' : ''} 
                onClick={() => handleCategoryChange('fashion')}
              >
                Fashion
              </button>
            </li>
            <li>
              <button 
                className={selectedCategory === 'home' ? 'active' : ''} 
                onClick={() => handleCategoryChange('home')}
              >
                Home & Living
              </button>
            </li>
            <li>
              <button 
                className={selectedCategory === 'toys' ? 'active' : ''} 
                onClick={() => handleCategoryChange('toys')}
              >
                Toys
              </button>
            </li>
          </ul>
        </div>

        <div className="search-bar">
          <input
            type="text"
            placeholder="Search products..."
            value={searchQuery}
            onChange={handleSearch}
          />
        </div>
      </div>

      {/* Product Grid */}
      <div className="product-grid">
        {filteredProducts.length > 0 ? (
          filteredProducts.map(product => (
            <div key={product.id} className="product-card">
              <img src={product.thumbnail} alt={product.title} />
              <h3>{product.title}</h3>
              <p>${product.price.toFixed(2)}</p>
              <div className="product-actions">
                <button 
                  className="cta-button small" 
                  onClick={() => handleAddToCart(product)}
                > 
                  Add to Cart
                </button>
                <Link to={`/products/${product.id}`} className="cta-button small secondary">
                  View Product
                </Link>
              </div>
            </div>
          ))
        ) : (
          <p>No products found.</p>
        )}
      </div>
    </main>
  );
};


export default Products;