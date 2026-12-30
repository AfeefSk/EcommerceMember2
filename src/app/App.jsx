// TEMPORARY SHELL. It only exists so the product module can run on its own.
// When the team merges, keep the routes and replace the header/admin wrapper
// with the shared layout and Member 5's admin dashboard shell.
import { Link, NavLink, Navigate, Route, Routes } from 'react-router-dom';
import {
  AdminProductFormPage,
  AdminProductsPage,
  ProductDetailPage,
  ProductsPage,
  SearchBar,
} from '../features/products';

export default function App() {
  return (
    <>
      <header className="shell-header">
        <Link to="/products" className="shell-brand">Your store</Link>
        <SearchBar />
        <nav className="shell-nav" aria-label="Main">
          <NavLink to="/products">Shop</NavLink>
          <NavLink to="/admin/products">Admin</NavLink>
        </nav>
      </header>
      <main className="shell-main">
        <Routes>
          <Route path="/" element={<Navigate to="/products" replace />} />
          <Route path="/products" element={<ProductsPage />} />
          {/* The cart owner can pass: renderActions={(product) => <AddToCart product={product} />} */}
          <Route path="/products/:id" element={<ProductDetailPage />} />

          {/* Member 5: nest these inside the admin shell and its login guard. */}
          <Route path="/admin/products" element={<AdminProductsPage />} />
          <Route path="/admin/products/new" element={<AdminProductFormPage key="new" />} />
          <Route path="/admin/products/:id/edit" element={<AdminProductFormPage key="edit" />} />

          <Route path="*" element={<p>Page not found. <Link to="/products">Browse products</Link></p>} />
        </Routes>
      </main>
    </>
  );
}
