import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/layout/Navbar";
import Hero from "./components/layout/Hero";
import FeaturedProducts from "./components/products/FeaturedProducts";
import { CartProvider } from "./context/CartContext";
import Cart from "./pages/cart";
import Home from "./pages/Home";
function App() {
  return (
    <>
      <CartProvider>
        <BrowserRouter>
          <Navbar />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/cart" element={<Cart />} />
          </Routes>
          <Cart />
          <Hero />
          <FeaturedProducts />
        </BrowserRouter>
      </CartProvider>
      <main>
        <h1>Modern Store</h1>
        <p>Your next favorite shopping destination.</p>
      </main>
    </>
  );
}
export default App;
