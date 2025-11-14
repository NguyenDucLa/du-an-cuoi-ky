import React from 'react';
import { BrowserRouter, Routes, Route, Navigate, Outlet, Link } from 'react-router-dom';

// --- CÁC TRANG CHUNG & NGƯỜI DÙNG ---
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import HomePage from './pages/HomePage';
import ProductsPage from './pages/ProductsPage';
import ProductDetailPage from './pages/ProductDetailPage';
import SearchResultsPage from './pages/SearchResultsPage';
import CartPage from './pages/CartPage';
import ProfilePage from './pages/ProfilePage';

// --- CÁC TRANG & LAYOUT ADMIN ---
import AdminLayout from './pages/AdminLayout';
import AdminProductsPage from './pages/AdminProductsPage';
import ProductFormPage from './pages/ProductFormPage';

// --- COMPONENTS & CONTEXT ---
import ProtectedRoute from './components/ProtectedRoute'; // <-- CHỈ IMPORT 1 LẦN
import AdminRoute from './components/AdminRoute';
import Navbar from './pages/Navbar';
import { CartProvider } from './context/CartContext';

import './App.css';
import './pages/HomePage.css';

// Layout chính cho người dùng (có Navbar)
function MainLayout() {
  return (
    <div>
      <Navbar />
      <main>
        <Outlet />
      </main>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <CartProvider>
        <div className="App">
          <Routes>
            {/* ======================================= */}
            {/* === 1. CÁC ROUTE CÔNG KHAI (PUBLIC) === */}
            {/* ======================================= */}
            <Route path="/" element={<Navigate to="/login" replace />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />

            {/* ======================================================== */}
            {/* === 2. CÁC ROUTE CẦN ĐĂNG NHẬP (CHO USER & ADMIN) === */}
            {/* ======================================================== */}
            <Route 
              element={
                <ProtectedRoute>
                  <MainLayout />
                </ProtectedRoute>
              }
            >
              <Route path="/home" element={<HomePage />} />
              <Route path="/products" element={<ProductsPage />} />
              <Route path="/products/:id" element={<ProductDetailPage />} />
              <Route path="/category/:categoryId" element={<ProductsPage />} />
              <Route path="/search" element={<SearchResultsPage />} />
              <Route path="/cart" element={<CartPage />} />
              <Route path="/profile" element={<ProfilePage />} />
            </Route>

            {/* ================================================= */}
            {/* === 3. CÁC ROUTE ADMIN ĐƯỢC BẢO VỆ 2 LỚP === */}
            {/* ================================================= */}
            <Route
              path="/admin"
              element={
                <ProtectedRoute> {/* Lớp 1: Phải đăng nhập */}
                  <AdminRoute>   {/* Lớp 2: Phải là Admin */}
                    <AdminLayout />
                  </AdminRoute>
                </ProtectedRoute>
              }
            >
              <Route index element={<Navigate to="products" replace />} />
              <Route path="products" element={<AdminProductsPage />} />
              <Route path="products/new" element={<ProductFormPage />} />
              <Route path="products/edit/:id" element={<ProductFormPage />} />
              {/* Ví dụ route cho quản lý danh mục sau này */}
              {/* <Route path="categories" element={<AdminCategoriesPage />} /> */}
            </Route>
            
            {/* ================================== */}
            {/* === 4. ROUTE 404 NOT FOUND === */}
            {/* ================================== */}
            <Route path="*" element={
              <div style={{ textAlign: 'center', marginTop: '50px' }}>
                <h2>404 Not Found</h2>
                <Link to="/home">Quay về trang chủ</Link>
              </div>
            } />
          </Routes>
        </div>
      </CartProvider>
    </BrowserRouter>
  );
}

export default App;