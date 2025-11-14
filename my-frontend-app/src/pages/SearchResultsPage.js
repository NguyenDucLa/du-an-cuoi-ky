// src/pages/SearchResultsPage.js

import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { searchProducts } from '../Services/apiService';
import ProductCard from '../components/ProductCard'; // Import component đã tách
import './SearchResultsPage.css';

function SearchResultsPage() {
  const [searchParams] = useSearchParams();
  const query = searchParams.get('q'); // Lấy từ khóa 'q' từ URL

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    // Chỉ tìm kiếm nếu có query
    if (query) {
      const fetchSearchResults = async () => {
        try {
          setLoading(true);
          const response = await searchProducts(query);
          setProducts(response.data);
        } catch (err) {
          setError('Không thể tải kết quả tìm kiếm.');
          console.error(err);
        } finally {
          setLoading(false);
        }
      };
      fetchSearchResults();
    } else {
      setProducts([]); // Nếu không có query, hiển thị danh sách rỗng
      setLoading(false);
    }
  }, [query]); // useEffect sẽ chạy lại mỗi khi 'query' trên URL thay đổi

  if (loading) return <div className="loading-message">Đang tìm kiếm...</div>;
  if (error) return <div className="error-message">{error}</div>;

  return (
    <div className="search-results-container">
      <h1 className="search-title">
        Kết quả tìm kiếm cho: <span>"{query}"</span>
      </h1>
      {products.length > 0 ? (
        <div className="product-list">
          {products.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <p className="no-results">Không tìm thấy sản phẩm nào phù hợp.</p>
      )}
    </div>
  );
}

export default SearchResultsPage;