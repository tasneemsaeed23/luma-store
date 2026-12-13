import { useState, useEffect } from "react";

import ProductGrid from "../components/ProductGrid";
import { getProducts } from "../services/productService";

function Home() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchProducts() {
      try {
        setLoading(true);

        const data = await getProducts();

        setProducts(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchProducts();
  }, []);

  return (
    <div className="home-page">
      <section className="hero">
        <p className="hero-subtitle">WELCOME TO LUMA</p>

        <h1>Discover Your Style</h1>

        <p className="hero-description">
          Explore our collection and find your new favorites.
        </p>

        <button className="shop-btn">Shop Now</button>
      </section>

      <section className="products-section">
        <h2>Our Products</h2>

        <p>Discover our latest collection.</p>

        {loading && <p>Loading products...</p>}

        {error && <p className="error-message">{error}</p>}

        {!loading && !error && <ProductGrid products={products} />}
      </section>
    </div>
  );
}

export default Home;
