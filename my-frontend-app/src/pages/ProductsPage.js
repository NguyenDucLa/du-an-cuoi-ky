// src/pages/ProductsPage.js

import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom"; // 1. Dùng useParams để lấy ID từ URL
import { getProducts, getProductsByCategoryId } from "../Services/apiService";
import ProductCard from '../components/ProductCard'; // 2. Tái sử dụng ProductCard cho giao diện đồng bộ

function ProductsPage() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // 3. Lấy categoryId từ URL. 
  // Ví dụ: Nếu URL là /category/1, categoryId sẽ là "1".
  // Nếu URL là /products, categoryId sẽ là undefined.
  const { categoryId } = useParams(); 

  useEffect(() => {
    setLoading(true);
    setError(null);

    let apiCall; // Biến để giữ lệnh gọi API

    // 4. KIỂM TRA: Nếu có categoryId trên URL...
    if (categoryId) {
      // ...thì gọi API lấy sản phẩm theo danh mục.
      // API này đã xử lý sẵn logic cha-con ở backend.
      apiCall = getProductsByCategoryId(categoryId);
    } 
    // 5. NGƯỢC LẠI: Nếu không có categoryId...
    else {
      // ...thì gọi API lấy tất cả sản phẩm.
      apiCall = getProducts();
    }

    // 6. Thực thi lệnh gọi API
    apiCall
      .then((response) => {
        setProducts(response.data);
      })
      .catch((err) => {
        console.error("Lỗi khi tải sản phẩm:", err);
        setError("Không thể tải được sản phẩm. Vui lòng thử lại sau.");
      })
      .finally(() => {
        setLoading(false);
      });

  // 7. useEffect sẽ chạy lại mỗi khi `categoryId` thay đổi
  }, [categoryId]);

  // --- PHẦN GIAO DIỆN ---

  if (loading) return <div className="loading-message">Đang tải sản phẩm...</div>;
  if (error) return <div className="error-message">{error}</div>;

  return (
    // Tái sử dụng các class CSS đã có để giao diện đồng bộ, đẹp mắt
    <div className="search-results-container" style={{ minHeight: "100vh" }}>
      <h1 className="search-title">
        {/* Tiêu đề sẽ thay đổi tùy theo trang */}
        {categoryId ? 'Sản phẩm' : 'Tất cả sản phẩm'}
      </h1>
      
      {products.length === 0 ? (
        <p className="no-results">Không có sản phẩm nào trong mục này.</p>
      ) : (
        <div className="product-list">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}

export default ProductsPage;