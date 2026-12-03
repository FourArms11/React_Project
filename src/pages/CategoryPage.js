import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import products from '../products';

const CATEGORY_TITLES = {
  'fruits-veggies': 'Fruits & Vegetables',
  'dairy-eggs': 'Dairy & Alternatives',
  snacks: 'Healthy Snacks',
  pantry: 'Grains & Pantry'
};

function CategoryPage({ onAddToCart }) {
  const { categoryName } = useParams();
  const [searchQuery, setSearchQuery] = useState('');
  const [under200Cal, setUnder200Cal] = useState(false);
  const [noAddedSugar, setNoAddedSugar] = useState(false);
  const [addedId, setAddedId] = useState(null);

  function handleAdd(product) {
    onAddToCart(product);
    setAddedId(product.id);
    setTimeout(() => setAddedId(null), 900);
  }

  // Filter by category first (if on /category/:categoryName)
  const categoryItems = categoryName
    ? products.filter((item) => item.category === categoryName)
    : products;

  // Apply search and user filter toggles
  const filteredItems = categoryItems.filter((item) => {
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matchesName = item.name.toLowerCase().includes(q);
      const matchesIngredients = item.keyIngredients.toLowerCase().includes(q);
      if (!matchesName && !matchesIngredients) {
        return false;
      }
    }
    if (under200Cal && item.calories >= 200) {
      return false;
    }
    if (noAddedSugar && !item.tags.includes('No Added Sugar')) {
      return false;
    }
    return true;
  });

  const pageTitle = categoryName
    ? CATEGORY_TITLES[categoryName] || 'Category'
    : 'All Healthy Groceries';

  return (
    <div className="container">
      <div className="page-header">
        <h1>{pageTitle}</h1>
        <p>
          Every item lists calories per serving and key ingredients upfront.
        </p>
      </div>

      {/* Filter Bar */}
      <div className="filter-bar">
        <div className="filter-options">
          <input
            type="search"
            className="search-input"
            placeholder="Search items or ingredients..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            aria-label="Search groceries"
          />

          <label className="filter-checkbox">
            <input
              type="checkbox"
              checked={under200Cal}
              onChange={(e) => setUnder200Cal(e.target.checked)}
            />
            Under 200 Calories
          </label>

          <label className="filter-checkbox">
            <input
              type="checkbox"
              checked={noAddedSugar}
              onChange={(e) => setNoAddedSugar(e.target.checked)}
            />
            No Added Sugar
          </label>
        </div>

        <span className="result-count">
          Showing {filteredItems.length} of {categoryItems.length} items
        </span>
      </div>

      {/* Product Grid */}
      {filteredItems.length === 0 ? (
        <div className="empty-state">
          <p>No groceries match your selected filters.</p>
          <button
            type="button"
            className="btn-secondary"
            onClick={() => {
              setSearchQuery('');
              setUnder200Cal(false);
              setNoAddedSugar(false);
            }}
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="product-grid">
          {filteredItems.map((product) => (
            <div key={product.id} className="product-card">
              <img
                src={product.image}
                alt={product.name}
                className="product-image"
              />
              <div className="product-body">
                <div className="product-top">
                  <h3 className="product-title">{product.name}</h3>
                  <span className="product-price">
                    ${product.price.toFixed(2)}
                  </span>
                </div>

                <span className="calorie-badge">
                  {product.calories} kcal / {product.servingSize}
                </span>

                <p className="ingredients-preview">
                  <strong>Key Ingredients:</strong> {product.keyIngredients}
                </p>

                <div className="card-actions">
                  <button
                    type="button"
                    className="btn-primary"
                    onClick={() => handleAdd(product)}
                  >
                    {addedId === product.id ? 'Added ✓' : 'Add to Cart'}
                  </button>
                  <Link
                    to={`/product/${product.id}`}
                    className="btn-secondary"
                  >
                    View Details
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default CategoryPage;
