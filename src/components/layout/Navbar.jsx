import { useState } from "react";
import { Search, UserRound, Heart, ShoppingBag, Menu, X } from "lucide-react";
import { useCart } from "../../hooks/useCart";
import "./Navbar.css";
import { Link } from "react-router-dom";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  // const { cart } = useCart();
  const { totalItems } = useCart();
  return (
    <header className="navbar">
      <div className="navbar-container">
        <div className="logo">
          MODERN<span>STORE.</span>
        </div>

        <nav className={`nav-links ${menuOpen ? "active" : ""}`}>
          <a href="/">Home</a>
          <a href="/shop">Shop</a>
          <a href="/categories">Categories</a>
          <a href="/about">About</a>
        </nav>

        <div className="nav-actions">
          <button aria-label="Search">
            <Search />
          </button>

          <button aria-label="Account">
            <UserRound />
          </button>

          <button aria-label="Wishlist">
            <Heart />
          </button>

          <button aria-label="Shopping cart">
            <Link to="/cart" className="cart-icon">
              <ShoppingBag />
              <span>{totalItems}</span>
            </Link>
          </button>
        </div>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  );
}

export default Navbar;
