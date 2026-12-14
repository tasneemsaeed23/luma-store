import ProductGrid from "../components/ProductGrid";

import useProducts from "../hooks/useProducts";

function Home() {
  const { products, loading, error } = useProducts();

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
