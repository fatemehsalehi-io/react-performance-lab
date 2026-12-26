import { Routes, Route } from "react-router-dom";
import { lazy, Suspense } from "react";
import Loading from "./components/Loading";

const Header = lazy(() => import("./components/Header"));
const Products = lazy(() => import("./pages/Products"));
const Cart = lazy(() => import("./pages/Cart"));
const Analytics = lazy(() => import("./pages/Analytics"));
const ProductDetails = lazy(() => import("./pages/ProductDetails"));



export default function App() {
  return (
    <>
      <Suspense fallback={<Loading />}>
        <Header />
        <Routes>
          <Route path="/" element={<Products />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/analytics" element={<Analytics />} />
          <Route path="/products/:id" element={<ProductDetails />} />
          <Route
            path="*"
            element={
              <main className="page-shell">
                <h1>Page not found</h1>
              </main>
            }
          />
        </Routes>
        <footer className="site-footer">
          <span>PERFLAB © 2025</span>
          <span>Built to learn. Tuned to improve.</span>
        </footer>
      </Suspense>
    </>
  );
}

// export default memo(App);