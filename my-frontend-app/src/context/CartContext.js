import React, { createContext, useState, useContext, useEffect, useCallback } from 'react';
import { getCart, addToCart, updateCartItem, removeFromCart } from '../Services/apiService'; // Đảm bảo đường dẫn đúng

const CartContext = createContext();

export const useCart = () => {
    return useContext(CartContext);
};

export const CartProvider = ({ children }) => {
    const [cart, setCart] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    
    const token = localStorage.getItem('token');

    const fetchCart = useCallback(async () => {
        if (!token) {
            setCart(null); // Nếu không có token, reset giỏ hàng
            return;
        }
        try {
            setLoading(true);
            const response = await getCart();
            setCart(response.data);
            setError(null);
        } catch (err) {
            setError('Could not fetch cart.');
            console.error("Lỗi khi tải giỏ hàng:", err);
            // Nếu token hết hạn (401, 403), có thể xử lý đăng xuất ở đây
        } finally {
            setLoading(false);
        }
    }, [token]);

    useEffect(() => {
        fetchCart();
    }, [fetchCart]);

    const addItemToCart = async (productId, quantity) => {
        try {
            const response = await addToCart(productId, quantity);
            setCart(response.data);
            alert('Đã thêm sản phẩm vào giỏ hàng!');
        } catch (err) {
            alert('Thêm sản phẩm thất bại.');
            console.error("Lỗi khi thêm vào giỏ:", err);
        }
    };

    const updateItemQuantity = async (cartItemId, quantity) => {
        try {
            // Cập nhật giao diện ngay lập tức để người dùng thấy phản hồi
            const originalCart = cart;
            const updatedItems = originalCart.items.map(item =>
                item.cartItemId === cartItemId ? { ...item, quantity } : item
            );
            setCart({ ...originalCart, items: updatedItems });

            const response = await updateCartItem(cartItemId, quantity);
            setCart(response.data); // Cập nhật lại với dữ liệu chính xác từ server
        } catch (err) {
            console.error("Lỗi khi cập nhật giỏ hàng:", err);
            // Nếu có lỗi, có thể khôi phục lại giỏ hàng ban đầu
        }
    };
    
    const removeItemFromCart = async (cartItemId) => {
        if (!window.confirm("Bạn có chắc muốn xóa sản phẩm này khỏi giỏ hàng?")) {
            return;
        }
        try {
            await removeFromCart(cartItemId);
            // Sau khi xóa thành công, fetch lại giỏ hàng để có dữ liệu mới nhất
            fetchCart(); 
        } catch (err) {
            console.error("Lỗi khi xóa khỏi giỏ hàng:", err);
        }
    };

    const value = {
        cart,
        loading,
        error,
        fetchCart,
        addItemToCart,
        updateItemQuantity,
        removeItemFromCart,
    };

    return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};