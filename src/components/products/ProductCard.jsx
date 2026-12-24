import "./ProductCard.css";
import { useCart } from "../../hooks/useCart";
function ProductCard({ product }) {
  const { addToCart } = useCart();
  return (
    <div className="product-card">
      <div className="product-image">
        <img src={product.thumbnail} alt={product.title} />

        <span className="product-category">{product.category}</span>
      </div>

      <div className="product-details">
        <h3>{product.title}</h3>

        <div className="product-rating">⭐ {product.rating}</div>

        <div className="product-bottom">
          <strong>${product.price}</strong>

          <button onClick={() => addToCart(product)}>Add to Cart</button>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;
