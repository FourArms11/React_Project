import React from 'react';
import { NavLink, Link } from 'react-router-dom';

function Navbar({ cartCount }) {
  return (
    <header className="navbar">
      <div className="navbar-inner">
        <Link to="/" className="nav-logo" aria-label="PureCart Home">
          <svg
            className="nav-logo-icon"
            viewBox="0 0 120 96"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            {/* Shopping Cart Frame */}
            <path
              d="M14 18H27L42 64H88L98 30H36"
              stroke="#4CAF50"
              strokeWidth="5.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {/* Cart Grid Lines */}
            <path
              d="M40 42H94M45 53H91M58 30V64M75 30V64"
              stroke="#4CAF50"
              strokeWidth="3.5"
              strokeLinecap="round"
            />
            {/* Cart Bottom & Wheels */}
            <path
              d="M42 64C37 64 34 68 34 72C34 75 36.5 77 40 77H87"
              stroke="#4CAF50"
              strokeWidth="5"
              strokeLinecap="round"
            />
            <circle cx="46" cy="84" r="5.5" stroke="#4CAF50" strokeWidth="4.5" />
            <circle cx="80" cy="84" r="5.5" stroke="#4CAF50" strokeWidth="4.5" />

            {/* Leafy Sprouts Growing From Cart */}
            <path
              d="M42 63C49 52 54 38 56 22"
              stroke="#7BC143"
              strokeWidth="4.5"
              strokeLinecap="round"
            />
            {/* Main Right Leaf */}
            <path
              d="M52 46C52 31 66 20 84 22C82 39 69 49 52 46Z"
              fill="#7BC143"
            />
            <path
              d="M55 44C63 36 72 30 81 24"
              stroke="#1E3A1E"
              strokeWidth="2"
              strokeLinecap="round"
            />
            {/* Top Leaf */}
            <path
              d="M54 27C47 17 44 10 47 4C57 8 62 17 54 27Z"
              fill="#7BC143"
            />
            {/* Left Leaves */}
            <path
              d="M46 43C33 41 22 33 17 24C28 22 39 29 46 43Z"
              fill="#7BC143"
            />
            <path
              d="M42 52C34 52 27 49 23 44C30 42 37 45 42 52Z"
              fill="#7BC143"
            />
          </svg>
          <span className="nav-logo-text">
            Pure<span>Cart</span>
          </span>
        </Link>

        <nav className="nav-links">
          <NavLink to="/" end className="nav-link">
            Home
          </NavLink>
          <NavLink to="/shop" className="nav-link">
            Shop All
          </NavLink>
          <NavLink to="/category/fruits-veggies" className="nav-link">
            Fruits &amp; Veggies
          </NavLink>
          <NavLink to="/category/dairy-eggs" className="nav-link">
            Dairy &amp; Eggs
          </NavLink>
          <NavLink to="/category/snacks" className="nav-link">
            Snacks
          </NavLink>
          <NavLink to="/category/pantry" className="nav-link">
            Pantry
          </NavLink>
          <Link to="/cart" className="cart-link">
            Cart ({cartCount})
          </Link>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
