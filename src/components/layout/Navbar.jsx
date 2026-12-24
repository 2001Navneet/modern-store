import { useState, useContext, useEffect } from "react";
import {
  Search,
  UserRound,
  Heart,
  ShoppingBag,
  Menu,
  X,
  ChevronDown,
} from "lucide-react";

import { useCart } from "../../hooks/useCart";
import { CartContext } from "../../context/CartContext";
import { Link } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [categoriesOpen, setCategoriesOpen] = useState(false);
  const [categories, setCategories] = useState([]);

  const { totalItems } = useCart();
  const { search, setSearch, selectedCategory, setSelectedCategory } =
    useContext(CartContext);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await fetch(
          "https://dummyjson.com/products/category-list"
        );

        if (!response.ok) {
          throw new Error("Failed to fetch categories");
        }

        const data = await response.json();
        setCategories(data);
      } catch (error) {
        console.error(error);
      }
    };

    fetchCategories();
  }, []);

  function handleCategorySelect(category) {
    setSelectedCategory(category);
    setCategoriesOpen(false);
    setMenuOpen(false);
  }

  return (
    <header className="navbar">
      <div className="navbar-container">
        <Link to="/" className="logo">
          MODERN<span>STORE.</span>
        </Link>

        <nav className={`nav-links ${menuOpen ? "active" : ""}`}>
          <Link to="/" onClick={() => setMenuOpen(false)}>
            Home
          </Link>

          <Link to="/" onClick={() => setMenuOpen(false)}>
            Shop
          </Link>

          <div className="category-dropdown">
            <button
              className="category-toggle"
              onClick={() => setCategoriesOpen(!categoriesOpen)}
              aria-expanded={categoriesOpen}
            >
              Categories
              <ChevronDown size={16} />
            </button>

            {categoriesOpen && (
              <div className="category-menu">
                <button
                  onClick={() => handleCategorySelect("all")}
                  className={selectedCategory === "all" ? "selected" : ""}
                >
                  All Products
                </button>

                {categories.map((category) => (
                  <button
                    key={category}
                    onClick={() => handleCategorySelect(category)}
                    className={selectedCategory === category ? "selected" : ""}
                  >
                    {category
                      .split("-")
                      .map(
                        (word) => word.charAt(0).toUpperCase() + word.slice(1)
                      )
                      .join(" ")}
                  </button>
                ))}
              </div>
            )}
          </div>

          <a href="/about">About</a>
        </nav>

        <div className="nav-actions">
          <button
            aria-label="Search"
            onClick={() => setSearchOpen(!searchOpen)}
          >
            {searchOpen ? <X /> : <Search />}
          </button>

          <button aria-label="Account">
            <UserRound />
          </button>

          <button aria-label="Wishlist">
            <Heart />
          </button>

          <Link to="/cart" className="cart-icon">
            <ShoppingBag />
            <span>{totalItems}</span>
          </Link>
        </div>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          {menuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {searchOpen && (
        <div className="navbar-search">
          <Search size={20} />
          <input
            type="text"
            placeholder="Search products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            autoFocus
          />
          <button onClick={() => setSearch("")}>Clear</button>
        </div>
      )}
    </header>
  );
}

export default Navbar;
