import { Link } from "react-router-dom";
import { Minus, Plus, Trash2, ArrowLeft, ShoppingBag } from "lucide-react";
import { useCart } from "../context/CartContext";

export default function Cart() {
  console.count("Cart rendered");
  const { cartItems, updateQuantity, removeFromCart } = useCart();


 
  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );

  if (cartItems.length === 0)
    return (
      <main className="page-shell narrow">
        <div className="empty-cart">
          <span className="empty-icon">
            <ShoppingBag size={28} />
          </span>
          <p className="eyebrow">YOUR BAG</p>
          <h1>Your cart is waiting.</h1>
          <p>Looks like you haven't added anything yet.</p>
          <Link className="primary-button" to="/">
            Explore products
          </Link>
        </div>
      </main>
    );

  return (
    <main className="page-shell narrow">
      <Link to="/" className="back-link">
        <ArrowLeft size={15} /> Continue shopping
      </Link>
      <div className="section-heading cart-heading">
        <div>
          <p className="eyebrow">YOUR SELECTION</p>
          <h1>Shopping cart</h1>
        </div>
        <span className="result-count">{cartItems.length} item</span>
      </div>

      <div className="cart-layout">
        <section className="cart-list">
      
          {cartItems.map((item) => (
            <article className="cart-item" key={item.id}>
              <img src={item.image} alt={item.title} />

              <div className="cart-item-info">
                <span className="category-tag-static">{item.category}</span>
                <h3>{item.title}</h3>
                <strong>${item.price.toFixed(2)}</strong>

                <div className="quantity-control">
                  <button
                    onClick={() => updateQuantity(item.id, -1)}
                    aria-label="Decrease quantity"
                  >
                    <Minus size={14} />
                  </button>

                  <span>{item.quantity}</span>

                  <button
                    onClick={() => updateQuantity(item.id, 1)}
                    aria-label="Increase quantity"
                  >
                    <Plus size={14} />
                  </button>
                </div>
              </div>

              <button
                className="remove-button"
                onClick={() => removeFromCart(item.id)}
                aria-label="Remove item"
              >
                <Trash2 size={14} />
              </button>
            </article>
          ))}
        </section>


        <aside className="order-summary">
          <p className="eyebrow">SUMMARY</p>
          <h2>Order details</h2>
          <div className="summary-line">
            <span>Subtotal</span>
            <b>${subtotal.toFixed(2)}</b>
          </div>
          <div className="summary-line">
            <span>Shipping</span>
            <b>Free</b>
          </div>
          <div className="summary-line total-line">
            <span>Total</span>
            <b>${subtotal.toFixed(2)}</b>
          </div>
          <button
            className="primary-button full-width"
            onClick={() => alert("Demo checkout — no payment is processed.")}
          >
            Continue to checkout
          </button>
          <small>Demo project · No real payment</small>
        </aside>
      </div>
    </main>
  );
}
