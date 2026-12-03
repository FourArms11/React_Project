import React from 'react';
import { Link } from 'react-router-dom';

function Cart({ cart, onUpdateQuantity, onRemoveItem, onClearCart }) {
  // Calculate total price across all cart items
  const totalPrice = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  // Calculate total calories across all cart items (per serving * quantity)
  const totalCalories = cart.reduce(
    (sum, item) => sum + item.calories * item.quantity,
    0
  );

  // Calculate total protein across all cart items (per serving * quantity)
  const totalProtein = cart.reduce(
    (sum, item) => sum + parseFloat(item.macros.protein) * item.quantity,
    0
  );

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  if (cart.length === 0) {
    return (
      <div className="container">
        <div className="page-header">
          <h1>Your Cart</h1>
        </div>
        <div className="empty-state">
          <p>Your grocery cart is currently empty.</p>
          <Link to="/shop" className="btn-primary">
            Start Shopping
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container">
      <div className="page-header">
        <h1>Your Cart ({totalItems} items)</h1>
        <p>Review your items, total cost, and total calorie count.</p>
      </div>

      <div className="cart-layout">
        {/* Cart Items List */}
        <div className="cart-items">
          {cart.map((item) => (
            <div key={item.id} className="cart-item">
              <img
                src={item.image}
                alt={item.name}
                className="cart-item-image"
              />

              <div className="cart-item-info">
                <h3>
                  <Link to={`/product/${item.id}`}>{item.name}</Link>
                </h3>
                <p className="cart-item-meta">
                  ${item.price.toFixed(2)} each &bull; {item.calories} kcal /{' '}
                  {item.servingSize} &bull; Subtotal:{' '}
                  <strong>${(item.price * item.quantity).toFixed(2)}</strong>
                </p>
              </div>

              <div className="quantity-controls">
                <button
                  type="button"
                  className="qty-btn"
                  onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                  aria-label="Decrease quantity"
                >
                  -
                </button>
                <span className="qty-value">{item.quantity}</span>
                <button
                  type="button"
                  className="qty-btn"
                  onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                  aria-label="Increase quantity"
                >
                  +
                </button>
              </div>

              <button
                type="button"
                className="remove-btn"
                onClick={() => onRemoveItem(item.id)}
              >
                Remove
              </button>
            </div>
          ))}
        </div>

        {/* Cart Summary Box */}
        <aside className="cart-summary">
          <h2>Order &amp; Nutrition Summary</h2>

          <div className="summary-row">
            <span>Total Items</span>
            <span>{totalItems}</span>
          </div>

          <div className="summary-row highlight">
            <span>Total Calories (per serving &times; qty)</span>
            <span>{totalCalories} kcal</span>
          </div>

          <div className="summary-row">
            <span>Total Protein (per serving &times; qty)</span>
            <span>{totalProtein.toFixed(1)}g</span>
          </div>

          <div className="summary-total">
            <span>Total Price</span>
            <span>${totalPrice.toFixed(2)}</span>
          </div>

          <button
            type="button"
            className="btn-primary"
            onClick={() => {
              alert('Order placed! Thank you for shopping with PureCart.');
              onClearCart();
            }}
          >
            Proceed to Checkout
          </button>
        </aside>
      </div>
    </div>
  );
}

export default Cart;
