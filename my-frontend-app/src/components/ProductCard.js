// src/components/ProductCard.js

import React from 'react';
import { Link } from 'react-router-dom';
import './ProductCard.css'; // Chúng ta sẽ tạo file CSS này

const ProductCard = ({ product }) => (
  <div className="product-card">
    <Link to={`/products/${product.id}`}>
      <img src={product.image || 'https://via.placeholder.com/200x200'} alt={product.name} />
      <h3 className="product-name">{product.name}</h3>
      <p className="product-price">{product.price.toLocaleString('vi-VN')} VNĐ</p>
    </Link>
  </div>
);

export default ProductCard;