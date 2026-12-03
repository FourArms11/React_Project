import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import products from '../products';

function ProductDetails({ onAddToCart }) {
  const { id } = useParams();
  const [added, setAdded] = useState(false);
  const product = products.find((item) => item.id === Number(id));

  function handleAdd() {
    onAddToCart(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 900);
  }

  if (!product) {
    return (
      <div className="container">
        <div className="empty-state">
          <p>Sorry, we could not find that grocery item.</p>
          <Link to="/shop" className="btn-primary">
            Back to Shop
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container">
      <Link to={`/category/${product.category}`} className="back-link">
        &larr; Back to {product.categoryLabel}
      </Link>

      <div className="details-layout">
        <img
          src={product.image}
          alt={product.name}
          className="details-image"
        />

        <div className="details-info">
          <span className="details-category">{product.categoryLabel}</span>
          <h1>{product.name}</h1>

          <div className="details-price-row">
            <span className="details-price">${product.price.toFixed(2)}</span>
            <span className="details-unit">
              Pack size: {product.unit} &bull; Serving: {product.servingSize}
            </span>
          </div>

          {/* Calorie & Macro Breakdown */}
          <div className="nutrition-box">
            <h3>Nutrition Breakdown (per {product.servingSize})</h3>
            <div className="macro-grid">
              <div className="macro-item">
                <div className="macro-value">{product.calories}</div>
                <div className="macro-label">Calories</div>
              </div>
              <div className="macro-item">
                <div className="macro-value">{product.macros.protein}</div>
                <div className="macro-label">Protein</div>
              </div>
              <div className="macro-item">
                <div className="macro-value">{product.macros.carbs}</div>
                <div className="macro-label">Carbs</div>
              </div>
              <div className="macro-item">
                <div className="macro-value">{product.macros.fats}</div>
                <div className="macro-label">Fats</div>
              </div>
            </div>
          </div>

          {/* Highlighted Full Ingredients List */}
          <div className="ingredients-box">
            <h3>Full Ingredients List</h3>
            <p>{product.fullIngredients}</p>
            <div className="tag-list">
              {product.tags.map((tag) => (
                <span key={tag} className="health-tag">
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <div>
            <button
              type="button"
              className="btn-primary"
              onClick={handleAdd}
            >
              {added ? 'Added to Cart ✓' : `Add to Cart — $${product.price.toFixed(2)}`}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductDetails;
