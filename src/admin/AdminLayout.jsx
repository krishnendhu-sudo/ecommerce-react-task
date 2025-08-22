// src/admin/AdminLayout.jsx
import { Outlet, Link } from "react-router-dom";

const AdminLayout = () => {
  return (
    <div className="flex h-screen">
      {/* Sidebar */}
      <aside className="w-64 bg-gray-800 text-white p-4">
        <h2 className="text-2xl font-bold mb-6">Admin Panel</h2>
        <nav className="space-y-4">
          <Link to="/admin" className="block hover:text-gray-300">Dashboard</Link>
          <Link to="/admin/products" className="block hover:text-gray-300">Products</Link>
          <Link to="/admin/categories" className="block hover:text-gray-300">Categories</Link>
          <Link to="/admin/offers" className="block hover:text-gray-300">Offers</Link>
          <Link to="/admin/orders" className="block hover:text-gray-300">Orders</Link>
        </nav>
      </aside>

      {/* Main content */}
      <main className="flex-1 p-6 bg-gray-100 overflow-y-auto">
        <Outlet />
      </main>
    </div>
  );
};

export default AdminLayout;
