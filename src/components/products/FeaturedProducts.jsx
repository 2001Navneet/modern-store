import { useState, useEffect, useContext } from "react";
// import { products } from "../../services/products";
import ProductCard from "./ProductCard";
import { getProducts } from "../../services/products";
import { CartContext } from "../../context/CartContext";
import "./FeaturedProducts.css";

function FeaturedProducts() {
  const [products, setProducts] = useState([]);
  const [Loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const { search, setSearch } = useContext(CartContext);
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [sortOption, setSortOption] = useState("recommended");
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const data = await getProducts();
        setProducts(data);
      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);
  // const filteredProducts = products.filter((product) =>
  //   product.title.toLowerCase().includes(search.toLowerCase())
  // );
  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.title
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      selectedCategory === "all" || product.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortOption === "price-low") {
      return a.price - b.price;
    }

    if (sortOption === "price-high") {
      return b.price - a.price;
    }

    if (sortOption === "rating") {
      return b.rating - a.rating;
    }

    return 0;
  });
  if (Loading) return <p>Loading products...</p>;
  if (error) return <p>{error}</p>;
  return (
    <section className="featured-products">
      <div className="featured-header">
        <div>
          <span>OUR COLLECTION</span>
          <h2>Featured Products</h2>
          <p>Handpicked products for your everyday lifestyle.</p>
        </div>

        <button className="view-all">View All →</button>
      </div>
      <select
        value={sortOption}
        onChange={(e) => setSortOption(e.target.value)}
      >
        <option value="recommended">Recommended</option>
        <option value="price-low">Price: Low to High</option>
        <option value="price-high">Price: High to Low</option>
        <option value="rating">Highest Rated</option>
      </select>

      <div className="products-grid">
        {sortedProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
        {filteredProducts.length === 0 && <p>No products found.</p>}
      </div>
    </section>
  );
}

export default FeaturedProducts;
