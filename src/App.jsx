import Navbar from "./components/layout/Navbar";
import Hero from "./components/layout/Hero";
import FeaturedProducts from "./components/products/FeaturedProducts";
import { CartProvider } from "./context/CartContext";
function App() {
  return (
    <>
      <CartProvider>
        <Navbar />
        <Hero />
        <FeaturedProducts />
      </CartProvider>
      <main>
        <h1>Modern Store</h1>
        <p>Your next favorite shopping destination.</p>
      </main>
    </>
  );
}
export default App;
