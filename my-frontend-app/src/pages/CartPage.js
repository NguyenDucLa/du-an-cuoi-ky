import React from 'react';
import { useCart } from '../context/CartContext';
import { Link } from 'react-router-dom';
import './CartPage.css';

const CartPage = () => {
    const { cart, loading, updateItemQuantity, removeItemFromCart } = useCart();

    if (loading) {
        return <div className="cart-container"><h2>Đang tải giỏ hàng của bạn...</h2></div>;
    }

    if (!cart || !cart.items || cart.items.length === 0) {
        return (
            <div className="cart-container cart-empty">
                <h2>Giỏ hàng của bạn đang trống.</h2>
                <Link to="/products" className="start-shopping-btn">Bắt đầu mua sắm</Link>
            </div>
        );
    }

    return (
        <div className="cart-container">
            <h1>Giỏ Hàng Của Tôi</h1>
            <div className="cart-content">
                <div className="cart-items-list">
                    {cart.items.map(item => (
                        <div key={item.cartItemId} className="cart-item">
                            <img 
                                src={item.productImageUrl || 'https://via.placeholder.com/100'} 
                                alt={item.productName} 
                                className="cart-item-image" 
                            />
                            <div className="cart-item-details">
                                <Link to={`/products/${item.productId}`} className="item-name">{item.productName}</Link>
                                <p className="item-price">{item.price.toLocaleString()} VND</p>
                                <div className="cart-item-actions">
                                    <button onClick={() => updateItemQuantity(item.cartItemId, item.quantity - 1)} disabled={item.quantity <= 1}>-</button>
                                    <span>{item.quantity}</span>
                                    <button onClick={() => updateItemQuantity(item.cartItemId, item.quantity + 1)}>+</button>
                                </div>
                            </div>
                            <div className="cart-item-subtotal">
                                <p>{(item.price * item.quantity).toLocaleString()} VND</p>
                                <button className="cart-item-remove" onClick={() => removeItemFromCart(item.cartItemId)}>
                                    Xóa
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
                <div className="cart-summary">
                    <h2>Tổng Quan Đơn Hàng</h2>
                    <div className="summary-row">
                        <span>Tổng số sản phẩm</span>
                        <span>{cart.totalItems}</span>
                    </div>
                    <div className="summary-row total-row">
                        <span>Thành tiền</span>
                        <span>{cart.totalPrice.toLocaleString()} VND</span>
                    </div>
                    <button className="checkout-button">Tiến Hành Thanh Toán</button>
                </div>
            </div>
        </div>
    );
};

export default CartPage;