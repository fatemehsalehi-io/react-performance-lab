import { useMemo, useState } from "react";
import { Search, SlidersHorizontal, ArrowUpDown } from "lucide-react";
import { products, categoriesList } from "../data/products";
import { useCart } from "../context/CartContext";
import ProductCard from "../components/ProductCard";

export default function Products() {
console.count("Products rendered");
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("featured");
  const [maxPrice, setMaxPrice] = useState(250);
  const [showFilters, setShowFilters] = useState(false);
  const { addToCart } = useCart();

  // INTENTIONAL BASELINE ISSUE:
  // Filtering and sorting run on EVERY render, even when unrelated state changes.
  // Sorting a copied array avoids mutating the source data.
  const visibleProducts = useMemo(()=>{
    let visibleProducts = products.filter((product) => {
      const matchesSearch = product.title
        .toLowerCase()
        .includes(search.toLowerCase());
  
  
      const matchesCategory = category === "All" || product.category === category;
  
  
      const matchesPrice = product.price <= maxPrice;
  
      
      return matchesSearch && matchesCategory && matchesPrice;
    });
  
    if (sort === "price-low")
      visibleProducts = [...visibleProducts].sort((a, b) => a.price - b.price);
    if (sort === "price-high")
      visibleProducts = [...visibleProducts].sort((a, b) => b.price - a.price);
    if (sort === "rating")
      visibleProducts = [...visibleProducts].sort((a, b) => b.rating - a.rating);



    return visibleProducts;
  },[search, category, maxPrice, sort])

  // INTENTIONAL BASELINE ISSUE:
  // Inline callback is created for every card on each parent render.
  return (
    <main className="page-shell">
      <section className="hero">
        <div>
          <p className="eyebrow">THE PERFORMANCE PLAYGROUND</p>
          <h1>
            Good gear.
            <br />
            <em>Better choices.</em>
          </h1>
          <p className="hero-copy">
            A deliberately unoptimized storefront. Explore the products, then
            open DevTools and make it faster.
          </p>
        </div>
        <div className="hero-art">
          <div className="hero-orbit orbit-one" />
          <div className="hero-orbit orbit-two" />
          <div className="hero-product">✳</div>
          <span className="hero-caption">ISSUE 001 / BUILD TO IMPROVE</span>
        </div>
      </section>

      <section className="catalog-section">
        <div className="section-heading">
          <div>
            <p className="eyebrow">CURATED FOR EVERYDAY</p>
            <h2>Explore products</h2>
          </div>
          <span className="result-count">
            {visibleProducts.length} products
          </span>
        </div>
        <div className="toolbar">
          <label className="search-box">
            <Search size={17} />
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search products..."
            />
          </label>
          <button
            className="secondary-button"
            onClick={() => setShowFilters(!showFilters)}
          >
            <SlidersHorizontal size={16} /> Filters
          </button>
          <label className="sort-select">
            <ArrowUpDown size={15} />
            <select
              value={sort}
              onChange={(event) => setSort(event.target.value)}
            >
              <option value="featured">Featured</option>
              <option value="price-low">Price: low to high</option>
              <option value="price-high">Price: high to low</option>
              <option value="rating">Top rated</option>
            </select>
          </label>
        </div>

        {showFilters && (
          <div className="filter-panel">
            <div className="category-options">
              {categoriesList.map((item) => (
                <button
                  key={item}
                  className={category === item ? "chip active" : "chip"}
                  onClick={() => setCategory(item)}
                >
                  {item}
                </button>
              ))}
            </div>
            <label className="price-filter">
              Maximum price <b>${maxPrice}</b>
              <input
                type="range"
                min="20"
                max="250"
                step="5"
                value={maxPrice}
                onChange={(event) => setMaxPrice(Number(event.target.value))}
              />
            </label>
          </div>
        )}
        <div className="product-grid">
          {visibleProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onAddToCart={addToCart}
            />
          ))}
        </div>
        {visibleProducts.length === 0 && (
          <div className="empty-state">
            <h3>No matching products</h3>
            <p>Try changing your search or filters.</p>
          </div>
        )}
      </section>
    </main>
  );
}
