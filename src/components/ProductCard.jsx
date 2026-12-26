import { Link } from "react-router-dom";
import { ShoppingCart, Star } from "lucide-react";
import { memo } from "react";


 function ProductCard({ product, onAddToCart }) {
  console.count(`ProductCard rendered: ${product.id}`);

  return (
    <article className="product-card">
      <Link to={`/products/${product.id}`} className="product-image-wrap">
        <img src={product.image} alt={product.title} loading="lazy" />
        <span className="category-tag">{product.category}</span>
      </Link>
      <div className="product-info">
        <div className="product-meta">
          <span>{product.category}</span>
          <span>
            <Star size={13} fill="currentColor" /> {product.rating}
          </span>
        </div>
        <Link to={`/products/${product.id}`} className="product-title">
          {product.title}
        </Link>
        <div className="product-bottom">
          <strong>${product.price.toFixed(2)}</strong>
          <button
            className="icon-button add-button"
            onClick={() => onAddToCart(product)}
            aria-label={`Add ${product.title} to cart`}
          >
            <ShoppingCart size={17} />
          </button>
        </div>
      </div>
    </article>
  );
}

export default memo(ProductCard);