import { useState } from "react";
import ProductGrid from "../components/ProductGrid";
import useProducts from "../hooks/useProducts";

function Home() {
  const { products, loading, error } = useProducts();

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [sortOrder, setSortOrder] = useState("default");

  // Get all unique categories from products
  const categories = [...new Set(products.map((product) => product.category))];

  // Filter products
  let filteredProducts = products.filter((product) => {
    const matchesSearch = product.title
      .toLowerCase()
      .includes(searchTerm.toLowerCase());

    const matchesCategory =
      selectedCategory === "all" || product.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  // Sort products by price
  if (sortOrder === "low-to-high") {
    filteredProducts.sort((a, b) => a.price - b.price);
  } else if (sortOrder === "high-to-low") {
    filteredProducts.sort((a, b) => b.price - a.price);
  }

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

        {!loading && !error && (
          <>
            <div className="products-controls">
              <input
                type="text"
                placeholder="Search products..."
                value={searchTerm}
                onChange={(event) => setSearchTerm(event.target.value)}
              />

              <select
                value={selectedCategory}
                onChange={(event) => setSelectedCategory(event.target.value)}
              >
                <option value="all">All Categories</option>

                {categories.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>

              <select
                value={sortOrder}
                onChange={(event) => setSortOrder(event.target.value)}
              >
                <option value="default">Default Sorting</option>
                <option value="low-to-high">Price: Low to High</option>
                <option value="high-to-low">Price: High to Low</option>
              </select>
            </div>

            {filteredProducts.length > 0 ? (
              <ProductGrid products={filteredProducts} />
            ) : (
              <p className="no-products">
                No products found. Try another search.
              </p>
            )}
          </>
        )}
      </section>
    </div>
  );
}

export default Home;
