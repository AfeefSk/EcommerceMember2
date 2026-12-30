import { Link, Navigate, Route, Routes } from 'react-router-dom';
import { AdminProductFormPage, AdminProductsPage } from '../features/products';

export default function App() {
  return (
    <>
      <header className="shell-header">
        <Link to="/admin/products" className="shell-brand">Store admin</Link>
      </header>
      <main className="shell-main">
        <Routes>
          <Route path="/admin/products" element={<AdminProductsPage />} />
          <Route path="/admin/products/new" element={<AdminProductFormPage key="new" />} />
          <Route path="/admin/products/:id/edit" element={<AdminProductFormPage key="edit" />} />
          <Route path="*" element={<Navigate to="/admin/products" replace />} />
        </Routes>
      </main>
    </>
  );
}
