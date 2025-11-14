import React, { useState, useEffect } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { getCategoriesTree } from '../Services/apiService';
import { useCart } from '../context/CartContext';
import './Navbar.css'; // Đảm bảo bạn đã import file CSS

function Navbar() {
  const navigate = useNavigate();
  const [categories, setCategories] = useState([]);
  const { cart } = useCart();

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await getCategoriesTree();
        setCategories(response.data);
      } catch (error) {
        console.error("Lỗi không thể tải cây danh mục:", error);
      }
    };
    fetchCategories();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/login');
    window.location.reload();
  };

  const totalItems = cart ? cart.totalItems : 0;

  // --- COMPONENT CON ĐỂ RENDER MENU ĐỆ QUY (ĐÃ SỬA LẠI) ---
  const renderCategoryLinks = (categoryList) => {
    return categoryList.map(category => {
      const hasChildren = category.children && category.children.length > 0;
      
      return (
        // Mỗi item là một div.dropdown-item
        <div key={category.id} className={`dropdown-item ${hasChildren ? 'has-submenu' : ''}`}>
          <NavLink
            to={`/category/${category.id}`}
            className={({ isActive }) => (isActive ? 'active' : '')}
          >
            {category.name}
          </NavLink>
          
          {/* Nếu có con, render menu con trong một div.sub-menu */}
          {hasChildren && (
            <div className="sub-menu">
              {renderCategoryLinks(category.children)}
            </div>
          )}
        </div>
      );
    });
  };

  return (
    <header className="navbar-header">
      <nav className="navbar">
        <div className="navbar-logo">
          <NavLink to="/home">MyShop</NavLink>
        </div>

        <div className="navbar-links">
          <NavLink to="/home" className="nav-link">Trang chủ</NavLink>
          <NavLink to="/products" className="nav-link">Tất cả sản phẩm</NavLink>
          
          {/* Container cho dropdown */}
          <div className="nav-item dropdown">
            <span className="nav-link dropdown-toggle">Danh mục </span>
            <div className="dropdown-content">
              {/* Bắt đầu render từ cấp cao nhất của cây danh mục */}
              {renderCategoryLinks(categories)}
            </div>
          </div>
        </div>

        <div className="navbar-actions">
          <NavLink to="/cart" className="nav-link cart-icon-link">
            🛒
            {totalItems > 0 && <span className="cart-badge">{totalItems}</span>}
          </NavLink>
          <NavLink to="/profile" className="nav-link profile-icon-link">
            👤
          </NavLink>
          <button onClick={handleLogout} className="logout-button">
            Đăng xuất
          </button>
        </div>
      </nav>
    </header>
  );
}

export default Navbar;