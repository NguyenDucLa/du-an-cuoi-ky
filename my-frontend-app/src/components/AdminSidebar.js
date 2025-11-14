import React from 'react';
import { NavLink } from 'react-router-dom';
import './AdminSidebar.css'; // Sẽ tạo file này ngay sau đây

const AdminSidebar = () => {
    return (
        <div className="admin-sidebar">
            <h3>Admin Panel</h3>
            <ul>
                <li>
                    <NavLink to="/admin/products">Quản lý Sản phẩm</NavLink>
                </li>
                <li>
                    <NavLink to="/admin/categories">Quản lý Danh mục</NavLink>
                </li>
                <li>
                    <NavLink to="/admin/users">Quản lý Người dùng</NavLink>
                </li>
            </ul>
        </div>
    );
};

export default AdminSidebar;