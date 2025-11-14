// src/pages/HomePage.js

import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom'; // 1. Import useNavigate
import { getFeaturedProducts, getNewestProducts, getMostViewedProducts } from '../Services/apiService';
import ProductCard from '../components/ProductCard'; // 2. Import ProductCard đã tách
import './HomePage.css';

function HomePage() {
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [newestProducts, setNewestProducts] = useState([]);
  const [mostViewedProducts, setMostViewedProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // 3. Thêm state cho ô tìm kiếm
  const [searchTerm, setSearchTerm] = useState('');
  const navigate = useNavigate(); // Khởi tạo hook navigate

  useEffect(() => {
    const fetchHomePageData = async () => {
      try {
        setLoading(true);
        const [featuredRes, newestRes, mostViewedRes] = await Promise.all([
          getFeaturedProducts(),
          getNewestProducts(),
          getMostViewedProducts()
        ]);
        setFeaturedProducts(featuredRes.data);
        setNewestProducts(newestRes.data);
        setMostViewedProducts(mostViewedRes.data);
      } catch (err) {
        setError('Lỗi: Không thể tải dữ liệu từ server.');
        console.error("Error fetching homepage data:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchHomePageData();
  }, []);

  // 4. Hàm xử lý khi người dùng submit form tìm kiếm
  const handleSearch = (e) => {
    e.preventDefault(); // Ngăn trang reload
    if (searchTerm.trim()) { // Chỉ tìm kiếm nếu input không rỗng
      navigate(`/search?q=${searchTerm}`); // Điều hướng đến trang kết quả
    }
  };

  if (loading) return <div className="loading-message">Đang tải trang chủ...</div>;
  if (error) return <div className="error-message">{error}</div>;

  return (
    <div className="homepage-container">
      {/* ... (Banner giữ nguyên) ... */}
      <section className="banner">
        <div className="banner-content">
            <h1>Khám Phá Thế Giới Công Nghệ</h1>
            <p>Sản phẩm chất lượng, ưu đãi ngập tràn!</p>
        </div>
      </section>

      {/* 5. Cập nhật thanh tìm kiếm */}
      <section className="search-bar-section">
        <form onSubmit={handleSearch} style={{ width: '100%', display: 'flex', justifyContent: 'center' }}>
          <input 
            type="text" 
            className="search-input" 
            placeholder="Bạn muốn tìm sản phẩm gì hôm nay?" 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <button type="submit" className="search-button">Tìm kiếm</button>
        </form>
      </section>

      {/* ... (Các section sản phẩm giữ nguyên, giờ chúng dùng ProductCard đã import) ... */}
      <section className="product-section">
        <h2 className="section-title">Sản phẩm nổi bật</h2>
        <div className="product-list">
          {featuredProducts.length > 0 ? (
            featuredProducts.map(product => <ProductCard key={product.id} product={product} />)
          ) : (
            <p>Chưa có sản phẩm nổi bật nào.</p>
          )}
        </div>
      </section>
      <section className="product-section">
        <h2 className="section-title">Hàng mới về</h2>
        <div className="product-list">
          {newestProducts.map(product => <ProductCard key={product.id} product={product} />)}
        </div>
      </section>
      <section className="product-section">
        <h2 className="section-title">Được quan tâm nhất</h2>
        <div className="product-list">
          {mostViewedProducts.map(product => <ProductCard key={product.id} product={product} />)}
        </div>
      </section>
    </div>
  );
}

export default HomePage;