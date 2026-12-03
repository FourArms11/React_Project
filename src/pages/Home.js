import React from 'react';
import { Link } from 'react-router-dom';
import products from '../products';

const CATEGORIES = [
  {
    slug: 'fruits-veggies',
    title: 'Fruits & Veggies',
    description: 'Fresh, washed greens, berries, and whole produce.'
  },
  {
    slug: 'dairy-eggs',
    title: 'Dairy & Eggs',
    description: 'High-protein Greek yogurt, pasture-raised eggs, and plant milks.'
  },
  {
    slug: 'snacks',
    title: 'Healthy Snacks',
    description: 'Raw nuts, roasted chickpeas, and clean trail mixes.'
  },
  {
    slug: 'pantry',
    title: 'Grains & Pantry',
    description: 'Single-ingredient oats, quinoa, and natural nut butters.'
  }
];

function Home({ onAddToCart }) {
  const [addedId, setAddedId] = React.useState(null);
  const featuredProducts = products.filter((item) => item.featured);

  function handleAdd(product) {
    onAddToCart(product);
    setAddedId(product.id);
    setTimeout(() => setAddedId(null), 900);
  }

  return (
    <div className="container">
      {/* Hero Banner */}
      <section className="hero">
        <span className="hero-tag">Transparent Grocery Shopping</span>
        <h1>
          Know what you eat: Transparent ingredients and calorie counts for every
          grocery item.
        </h1>
        <p>
          PureCart makes everyday healthy shopping simple. Check exact calories,
          macros, and full ingredient lists before adding anything to your cart.
        </p>
        <div className="hero-actions">
          <Link to="/shop" className="btn-primary">
            Browse All Groceries
          </Link>
          <Link to="/category/fruits-veggies" className="btn-secondary">
            Explore Fresh Produce
          </Link>
        </div>
      </section>

      {/* Quick Category Cards */}
      <section>
        <div className="section-header">
          <h2>Shop by Category</h2>
        </div>
        <div className="category-grid">
          {CATEGORIES.map((cat) => (
            <Link
              key={cat.slug}
              to={`/category/${cat.slug}`}
              className="category-card"
            >
              <h3>{cat.title}</h3>
              <p>{cat.description}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Healthy Picks */}
      <section>
        <div className="section-header">
          <h2>Featured Healthy Picks</h2>
          <Link to="/shop" className="section-link">
            View all items &rarr;
          </Link>
        </div>

        <div className="product-grid">
          {featuredProducts.map((product) => (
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
      </section>
    </div>
  );
}

export default Home;
