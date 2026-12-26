import {
  BarChart3,
  Package,
  DollarSign,
  ShoppingCart,
  TrendingUp,
} from "lucide-react";

import { products } from "../data/products";
import { useCart } from "../context/CartContext";
import StatCard from "../components/StatCard";
import { useMemo } from "react";

export default function Analytics() {
  const { cartItems } = useCart();
  const units = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const revenue = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );

  const categoryCounts = useMemo(() => {
    return products.reduce((result, product) => {
      result[product.category] = (result[product.category] || 0) + 1;
      return result;
    }, {});
  }, []);

  const max = useMemo(() => {
    Math.max(...Object.values(categoryCounts));
  }, [categoryCounts]);

  return (
    <main className="page-shell">
      <div className="section-heading analytics-title">
        <div>
          <p className="eyebrow">STORE OVERVIEW</p>
          <h1>Analytics</h1>
          <p className="muted">A snapshot of your demo storefront.</p>
        </div>
        <span className="date-pill">LIVE DEMO DATA</span>
      </div>
      <section className="stats-grid">
        <StatCard
          label="Products"
          value={products.length}
          note="Available in catalog"
          icon={Package}
        />
        <StatCard
          label="Cart units"
          value={units}
          note="Items currently selected"
          icon={ShoppingCart}
        />
        <StatCard
          label="Cart value"
          value={`$${revenue.toFixed(2)}`}
          note="Potential order value"
          icon={DollarSign}
        />
        <StatCard
          label="Categories"
          value={Object.keys(categoryCounts).length}
          note="Across the catalog"
          icon={BarChart3}
        />
      </section>
      <section className="analytics-grid">
        <div className="panel chart-panel">
          <div className="panel-heading">
            <div>
              <p className="eyebrow">CATALOG BREAKDOWN</p>
              <h2>Products by category</h2>
            </div>
            <TrendingUp size={19} />
          </div>
          <div className="bar-chart">
            {Object.entries(categoryCounts).map(([name, count]) => (
              <div className="bar-row" key={name}>
                <span>{name}</span>
                <div className="bar-track">
                  <div
                    className="bar-fill"
                    style={{ width: `${(count / max) * 100}%` }}
                  />
                </div>
                <b>{count}</b>
              </div>
            ))}
          </div>
        </div>
        <div className="panel insight-panel">
          <p className="eyebrow">QUICK INSIGHT</p>
          <h2>Small changes add up.</h2>
          <p>
            This dashboard is intentionally simple. Use the React Profiler to
            see which parts update when cart data changes.
          </p>
          <div className="insight-number">
            100<span> demo products</span>
          </div>
        </div>
      </section>
    </main>
  );
}
