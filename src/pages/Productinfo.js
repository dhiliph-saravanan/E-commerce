import { useState, useEffect, useContext } from 'react';
import { useParams, Link } from 'react-router-dom';
import { CartContext } from '../context/CartContext';

const ProductInfo = () => {
  const { id } = useParams();
  const { addToCart } = useContext(CartContext);
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [notification, setNotification] = useState('');

  useEffect(() => {
    setLoading(true);
    fetch(`https://dummyjson.com/products/${id}`)
      .then(res => {
        if (!res.ok) {
          throw new Error('Product not found');
        }
        return res.json();
      })
      .then(data => {
        setProduct(data);
        setLoading(false);
      })
      .catch(error => {
        setError(error.message);
        setLoading(false);
      });
  }, [id]);

  const handleAddToCart = (product) => {
    addToCart(product);
    setNotification(`${product.title} added to cart!`);
    setTimeout(() => setNotification(''), 3000);
  };

  const handleNextImage = () => {
    if (product && product.images.length > 0) {
      setCurrentImageIndex((prevIndex) => 
        prevIndex === product.images.length - 1 ? 0 : prevIndex + 1
      );
    }
  };

  const handlePrevImage = () => {
    if (product && product.images.length > 0) {
      setCurrentImageIndex((prevIndex) => 
        prevIndex === 0 ? product.images.length - 1 : prevIndex - 1
      );
    }
  };

  if (loading) {
    return <div className="product-info"><p>Loading product...</p></div>;
  }

  if (error) {
    return (
      <div className="product-info">
        <p>{error}</p>
        <Link to="/products" className="cta-button">Back to Products</Link>
      </div>
    );
  }

  return (
    <main className="product-info">
      {notification && (
        <div className="notification">
          {notification}
        </div>
      )}
      {product && (
        <>
          <h1>{product.title}</h1>
          <div className="product-details">
            <div className="product-image-gallery">
              <img 
                src={product.images[currentImageIndex]} 
                alt={product.title} 
                className="product-image"
              />
              {product.images.length > 1 && (
                <div className="image-controls">
                  <button onClick={handlePrevImage} className="image-nav-btn">←</button>
                  <button onClick={handleNextImage} className="image-nav-btn">→</button>
                </div>
              )}
            </div>
            <div className="product-info-content">
              <p className="product-price">${product.price.toFixed(2)}</p>
              <p className="product-description">{product.description}</p>
              <p className="product-category">Category: {product.category}</p>
              <p className="product-stock">In Stock: {product.stock}</p>
              <div className="product-actions">
                <button 
                  className="cta-button" 
                  onClick={() => handleAddToCart(product)}
                >
                  Add to Cart
                </button>
                <Link to="/products" className="cta-button secondary">
                  Back to Products
                </Link>
              </div>
            </div>
          </div>
        </>
      )}
    </main>
  );
};

export default ProductInfo;