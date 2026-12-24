import "./Hero.css";

function Hero() {
  return (
    <section className="hero">
      <div className="hero-content">
        <span className="hero-tag">NEW COLLECTION 2026</span>

        <h1>
          Style That <br />
          Speaks <span>For You.</span>
        </h1>

        <p>
          Discover thoughtfully selected pieces that bring comfort, confidence
          and timeless style to your everyday life.
        </p>

        <button className="hero-button">
          Shop Now <span>→</span>
        </button>

        <div className="hero-info">
          <div>
            <strong>500+</strong>
            <small>Products</small>
          </div>

          <div>
            <strong>100%</strong>
            <small>Quality</small>
          </div>

          <div>
            <strong>24/7</strong>
            <small>Support</small>
          </div>
        </div>
      </div>

      <div className="hero-image">
        <img
          src="https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=1000"
          alt="Fashion model wearing a modern outfit"
        />

        <div className="image-label">
          <span>CURATED FOR YOU</span>
          <strong>Everyday Essentials</strong>
        </div>
      </div>
    </section>
  );
}

export default Hero;
