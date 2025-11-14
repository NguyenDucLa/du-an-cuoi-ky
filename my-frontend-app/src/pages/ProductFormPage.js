import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';

import { 
    getProductById, 
    createProduct, 
    updateProduct, 
    getCategories 
} from '../Services/apiService';

import './AdminForm.css';

const ProductFormPage = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const isEditing = Boolean(id);

    const [product, setProduct] = useState({
        name: '',
        price: 0,
        quantity: 0,
        description: '',
        image: '',
        isFeatured: false,
        categoryId: ''
    });

    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                // API đúng của bạn: /api/categories
                const categoriesResponse = await getCategories();
                setCategories(categoriesResponse.data);

                if (isEditing) {
                    const productResponse = await getProductById(id);
                    setProduct({
                        ...productResponse.data,
                        categoryId: productResponse.data.categoryId
                    });
                }
            } catch (error) {
                console.error("Lỗi khi tải dữ liệu form:", error.response || error);
                alert("Không thể tải dữ liệu: " + (error.response?.status || ""));
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, [id, isEditing]);

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setProduct(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!product.categoryId) {
            alert("Vui lòng chọn danh mục.");
            return;
        }

        try {
            if (isEditing) {
                await updateProduct(id, product);
            } else {
                await createProduct(product);
            }
            navigate('/admin/products');
        } catch (error) {
            console.error("Lỗi khi lưu sản phẩm:", error);
            alert("Lưu sản phẩm thất bại.");
        }
    };

    if (loading && isEditing) {
        return <h2>Đang tải thông tin sản phẩm...</h2>;
    }

    return (
        <div>
            <h2>{isEditing ? 'Chỉnh sửa Sản phẩm' : 'Thêm Sản phẩm mới'}</h2>

            <form onSubmit={handleSubmit} className="admin-form">
                <div className="form-group">
                    <label>Tên sản phẩm</label>
                    <input type="text" name="name" value={product.name} onChange={handleChange} required />
                </div>

                <div className="form-group">
                    <label>Giá</label>
                    <input type="number" name="price" value={product.price} onChange={handleChange} required min="0" />
                </div>

                <div className="form-group">
                    <label>Số lượng</label>
                    <input type="number" name="quantity" value={product.quantity} onChange={handleChange} required min="0" />
                </div>

                <div className="form-group">
                    <label>Mô tả</label>
                    <textarea name="description" value={product.description} onChange={handleChange}></textarea>
                </div>

                <div className="form-group">
                    <label>URL Hình ảnh</label>
                    <input type="text" name="image" value={product.image} onChange={handleChange} />
                </div>

                <div className="form-group">
                    <label>Danh mục</label>
                    <select name="categoryId" value={product.categoryId} onChange={handleChange} required>
                        <option value="">-- Chọn danh mục --</option>

                        {categories.map(cat => (
                            <option key={cat.id} value={cat.id}>
                                {cat.name}
                            </option>
                        ))}
                    </select>
                </div>

                <div className="form-group-checkbox">
                    <label>
                        <input type="checkbox"
                               name="isFeatured"
                               checked={product.isFeatured}
                               onChange={handleChange}
                        />
                        Sản phẩm nổi bật
                    </label>
                </div>

                <button type="submit" className="submit-btn">Lưu</button>
            </form>
        </div>
    );
};

export default ProductFormPage;
