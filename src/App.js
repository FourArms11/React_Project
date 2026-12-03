import React, { useState, useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import CategoryPage from './pages/CategoryPage';
import ProductDetails from './pages/ProductDetails';
import Cart from './pages/Cart';

function App() {
  // Load saved cart from localStorage on initial render
  const [cart, setCart] = useState(() => {
    const saved = localStorage.getItem('purecart_items');
    return saved ? JSON.parse(saved) : [];
  });

  // Save cart to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('purecart_items', JSON.stringify(cart));
  }, [cart]);

  // Add item to cart or increase quantity if already present
  function handleAddToCart(product) {
    setCart((prevCart) => {
      const existing = prevCart.find((item) => item.id === product.id);
      if (existing) {
        return prevCart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prevCart, { ...product, quantity: 1 }];
    });
  }

  // Update quantity or remove item if quantity drops to 0
  function handleUpdateQuantity(productId, newQuantity) {
    if (newQuantity <= 0) {
      handleRemoveItem(productId);
      return;
    }
    setCart((prevCart) =>
      prevCart.map((item) =>
        item.id === productId ? { ...item, quantity: newQuantity } : item
      )
    );
  }

  // Remove item completely from cart
  function handleRemoveItem(productId) {
    setCart((prevCart) => prevCart.filter((item) => item.id !== productId));
  }

  // Empty all items from cart
  function handleClearCart() {
    setCart([]);
  }

  // Total number of items for the Navbar badge
  const totalCartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="app">
      <Navbar cartCount={totalCartCount} />

      <main className="main-content">
        <Routes>
          <Route path="/" element={<Home onAddToCart={handleAddToCart} />} />
          <Route
            path="/shop"
            element={<CategoryPage onAddToCart={handleAddToCart} />}
          />
          <Route
            path="/category/:categoryName"
            element={<CategoryPage onAddToCart={handleAddToCart} />}
          />
          <Route
            path="/product/:id"
            element={<ProductDetails onAddToCart={handleAddToCart} />}
          />
          <Route
            path="/cart"
            element={
              <Cart
                cart={cart}
                onUpdateQuantity={handleUpdateQuantity}
                onRemoveItem={handleRemoveItem}
                onClearCart={handleClearCart}
              />
            }
          />
          <Route path="*" element={<Home onAddToCart={handleAddToCart} />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
