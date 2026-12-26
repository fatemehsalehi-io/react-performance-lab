import { Link, useParams } from "react-router-dom";
import { ArrowLeft, Star, ShoppingCart, Check } from "lucide-react";
import { products } from "../data/products";
import { useCart } from "../context/CartContext";

export default function ProductDetails() {
  const { id } = useParams();
  const product = products.find((item) => item.id === Number(id));
  const { addToCart } = useCart();

  if (!product)
    return (
      <main className="page-shell">
        <div className="empty-state">
          <h2>Product not found</h2>
          <Link to="/">Back to products</Link>
        </div>
      </main>
    );

  return (
    <main className="page-shell">
      <Link to="/" className="back-link">
        <ArrowLeft size={15} /> Back to products
      </Link>
      <section className="detail-layout">
        <div className="detail-image">
          <img src={product.image} alt={product.title} />
        </div>
        <div className="detail-info">
          <p className="eyebrow">
            {product.category} / PRODUCT NO. {product.id}
          </p>
          <h1>{product.title}</h1>
          <div className="detail-rating">
            <Star size={16} fill="currentColor" /> {product.rating}{" "}
            <span>·</span> <Check size={15} /> In stock ({product.stock})
          </div>
          <strong className="detail-price">${product.price.toFixed(2)}</strong>
          <p className="detail-description">{product.description}</p>
          <button className="primary-button" onClick={() => addToCart(product)}>
            <ShoppingCart size={17} /> Add to cart
          </button>
          <p className="shipping-note">
            Thoughtful design. Everyday utility. Demo storefront.
          </p>
        </div>
      </section>
    </main>
  );
}
