import { Link } from "react-router";

function ProductCard({ product }) {
  return (
    <div className="product-card">
      <img src={product.thumbnail} alt={product.title} />

      <div className="product-info">
        <h3>{product.title}</h3>

        <p className="product-category">{product.category}</p>

        <p className="product-price">${product.price}</p>

        <p className="product-rating">⭐ {product.rating}</p>

        <Link to={`/products/${product.id}`} className="view-product-btn">
          View Product
        </Link>
      </div>
    </div>
  );
}

export default ProductCard;
