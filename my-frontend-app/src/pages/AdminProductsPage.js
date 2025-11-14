import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getProducts, deleteProduct } from '../Services/apiService';
import './AdminTable.css'; // File CSS chung cho các bảng admin

const AdminProductsPage = () => {
    const [products, setProducts] = useState([]);

    const fetchProducts = async () => {
        try {
            const response = await getProducts();
            setProducts(response.data);
        } catch (error) {
            console.error("Failed to fetch products:", error);
        }
    };

    useEffect(() => {
        fetchProducts();
    }, []);

    const handleDelete = async (id) => {
        if (window.confirm('Bạn có chắc muốn xóa sản phẩm này?')) {
            try {
                await deleteProduct(id);
                // Tải lại danh sách sản phẩm sau khi xóa thành công
                fetchProducts();
            } catch (error) {
                console.error("Failed to delete product:", error);
                alert('Xóa sản phẩm thất bại.');
            }
        }
    };

    return (
        <div>
            <div className="admin-header">
                <h2>Quản lý Sản phẩm</h2>
                <Link to="/admin/products/new" className="add-new-btn">Thêm mới</Link>
            </div>
            <table className="admin-table">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Tên sản phẩm</th>
                        <th>Giá</th>
                        <th>Số lượng</th>
                        <th>Hành động</th>
                    </tr>
                </thead>
                <tbody>
                    {products.map(product => (
                        <tr key={product.id}>
                            <td>{product.id}</td>
                            <td>{product.name}</td>
                            <td>{product.price.toLocaleString()} VND</td>
                            <td>{product.quantity}</td>
                            <td>
                                <Link to={`/admin/products/edit/${product.id}`} className="action-btn edit">Sửa</Link>
                                <button onClick={() => handleDelete(product.id)} className="action-btn delete">Xóa</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default AdminProductsPage;