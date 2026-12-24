import { useCart } from "../hooks/useCart";
import "./Cart.css";

function Cart() {
  const { cart, totalItems } = useCart();

  return (
    <div className="cart-page">
      <h1>Shopping Cart</h1>
      <p>{totalItems} items in your cart</p>

      {cart.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <div className="cart-items">
          {cart.map((item) => (
            <div className="cart-item" key={item.id}>
              <img src={item.thumbnail} alt={item.title} />

              <div className="cart-item-info">
                <h3>{item.title}</h3>
                <p>${item.price}</p>
                <p>Quantity: {item.quantity}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Cart;
