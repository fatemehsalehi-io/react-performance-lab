import { Link, NavLink } from "react-router-dom";
import { ShoppingBag, Activity, Store } from "lucide-react";
import { useCart } from "../context/CartContext";

export default function Header() {
  const { cartItems } = useCart();
  const count = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <header className="site-header">
      <Link to="/" className="brand"><span className="brand-mark"><Store size={19} /></span> perf<span>lab</span></Link>
      <nav className="main-nav">
        <NavLink to="/" end>Products</NavLink>
        <NavLink to="/analytics"><Activity size={15} /> Analytics</NavLink>
      </nav>
      <Link to="/cart" className="cart-link"><ShoppingBag size={18} /> Cart <b>{count}</b></Link>
    </header>
  );
}
