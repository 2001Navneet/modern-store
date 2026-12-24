import { products } from "../../services/products";
import ProductCard from "./ProductCard";
import "./FeaturedProducts.css";

function FeaturedProducts() {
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

      <div className="products-grid">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}

export default FeaturedProducts;
