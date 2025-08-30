import { useContext } from 'react';
import { Link } from 'react-router-dom';
import { CartContext } from '../context/CartContext';

const Cart = () => {
  const { cart, removeFromCart, updateQuantity, clearCart, getTotal, getItemCount } = useContext(CartContext);

  return (
    <main className="cart">
      <h1>Your Shopping Cart ({getItemCount()} items)</h1>
      {cart.length > 0 ? (
        <>
          <table className="cart-table">
            <thead>
              <tr>
                <th>Product</th>
                <th>Price</th>
                <th>Quantity</th>
                <th>Total</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {cart.map(item => (
                <tr key={item.id}>
                  <td>{item.title}</td>
                  <td>${item.price.toFixed(2)}</td>
                  <td>
                    <div className="quantity-controls">
                      <button 
                        className="quantity-btn" 
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      >
                        -
                      </button>
                      <span>{item.quantity}</span>
                      <button 
                        className="quantity-btn" 
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      >
                        +
                      </button>
                    </div>
                  </td>
                  <td>${(item.price * item.quantity).toFixed(2)}</td>
                  <td>
                    <button 
                      className="remove-btn" 
                      onClick={() => removeFromCart(item.id)}
                    >
                      Remove
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr>
                <td colSpan="3">Grand Total</td>
                <td>${getTotal()}</td>
                <td></td>
              </tr>
            </tfoot>
          </table>
          <div className="cart-actions">
            <button className="cta-button secondary" onClick={clearCart}>
              Clear Cart
            </button>
            <Link to="/checkout" className="cta-button">
              Proceed to Checkout
            </Link>
          </div>
        </>
      ) : (
        <div className="empty-cart">
          <p>Your cart is empty.</p>
          <Link to="/products" className="cta-button">Shop Now</Link>
        </div>
      )}
    </main>
  );
};

export default Cart;