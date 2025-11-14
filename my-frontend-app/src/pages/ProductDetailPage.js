import React, { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { getProductById, getRelatedProducts } from '../Services/apiService';
import { useCart } from '../context/CartContext'; // <-- Bước 1: Import useCart

function ProductDetailPage() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [related, setRelated] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const { addItemToCart } = useCart(); // <-- Bước 2: Lấy hàm từ context

  useEffect(() => {
    window.scrollTo(0, 0);
    const fetchAllData = async () => {
      setLoading(true);
      setError(null);
      setProduct(null);
      setRelated([]);
      try {
        const productResponse = await getProductById(id);
        const currentProduct = productResponse.data;
        setProduct(currentProduct);
        if (currentProduct && currentProduct.categoryId) {
          try {
            const relatedResponse = await getRelatedProducts(currentProduct.categoryId);
            const filteredRelated = relatedResponse.data
              .filter(p => p.id !== currentProduct.id)
              .slice(0, 4);
            setRelated(filteredRelated);
          } catch (relatedError) {
            console.error("Không thể tải sản phẩm liên quan:", relatedError);
          }
        }
      } catch (mainError) {
        console.error("Lỗi khi tải chi tiết sản phẩm:", mainError);
        setError("Không thể tải thông tin sản phẩm.");
        if (mainError.response && (mainError.response.status === 401 || mainError.response.status === 403)) {
          navigate('/login');
        }
      } finally {
        setLoading(false);
      }
    };
    fetchAllData();
  }, [id, navigate]);

  // --- Bước 3: THAY THẾ HOÀN TOÀN HÀM NÀY ---
  const handleAddToCart = () => {
    if (product) {
      // Gọi hàm từ context để thêm 1 sản phẩm vào giỏ hàng
      addItemToCart(product.id, 1);
    }
  };

  if (loading) {
    return <div style={pageStyle}>Đang tải sản phẩm...</div>;
  }
  if (error) {
    return <div style={pageStyle}>{error}</div>;
  }
  if (!product) {
    return <div style={pageStyle}>Không tìm thấy sản phẩm.</div>;
  }

  return (
    <div style={pageStyle}>
      <div style={{ maxWidth: "1000px", margin: "0 auto" }}>
        <Link to="/products" style={backLinkStyle}>← Quay lại danh sách</Link>
        <div style={cardStyle}>
          <div style={{ flex: "1 1 320px", textAlign: "center" }}>
            <img src={product.image || "https://via.placeholder.com/350x300?text=No+Image"} alt={product.name} style={imageStyle}/>
          </div>
          <div style={{ flex: "2 1 400px" }}>
            <h2 style={{ fontSize: "1.8rem", marginBottom: "10px" }}>{product.name}</h2>
            <p style={{ color: "#555", lineHeight: "1.6" }}>{product.description}</p>
            <h3 style={{ color: "#d32f2f", marginTop: "15px", fontSize: "1.4rem" }}>
              💰 {product.price.toLocaleString()} VND
            </h3>
            <p style={{ marginTop: "10px" }}><b>Kho còn:</b> {product.quantity}</p>
            <button onClick={handleAddToCart} style={buttonStyle}>🛒 Thêm vào giỏ hàng</button>
          </div>
        </div>
        
        <div style={{ marginTop: "60px" }}>
          <h3 style={{ textAlign: "center", marginBottom: "20px", fontSize: '1.5rem' }}>Sản phẩm liên quan</h3>
          {related.length > 0 && (
            <div style={relatedContainerStyle}>
              {related.map((p) => (
                <Link key={p.id} to={`/products/${p.id}`} style={{ textDecoration: "none", color: "inherit" }}>
                  <div style={relatedCardStyle} onMouseOver={(e) => e.currentTarget.style.transform = 'translateY(-5px)'} onMouseOut={(e) => e.currentTarget.style.transform = 'translateY(0)'}>
                    <img src={p.image || "https://via.placeholder.com/220x160?text=No+Image"} alt={p.name} style={relatedImageStyle}/>
                    <h4 style={{ margin: "10px 0 5px", fontSize: "1rem" }}>{p.name}</h4>
                    <p style={{ color: "#d32f2f", fontWeight: "600", fontSize: '0.9rem' }}>{p.price.toLocaleString()} VND</p>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

const pageStyle = { padding: "40px 20px", fontFamily: "'Poppins', sans-serif", backgroundColor: "#f9fafb", minHeight: "100vh" };
const backLinkStyle = { display: "inline-block", textDecoration: "none", color: "#007bff", marginBottom: "20px", fontWeight: "500" };
const cardStyle = { display: "flex", flexWrap: "wrap", gap: "30px", backgroundColor: "#fff", borderRadius: "15px", padding: "25px", boxShadow: "0 6px 15px rgba(0,0,0,0.08)" };
const imageStyle = { width: "100%", maxWidth: "350px", height: "300px", objectFit: "cover", borderRadius: "12px", boxShadow: "0 4px 10px rgba(0,0,0,0.1)" };
const buttonStyle = { marginTop: "20px", padding: "10px 20px", backgroundColor: "#007bff", color: "#fff", border: "none", borderRadius: "8px", cursor: "pointer", fontWeight: "500" };
const relatedContainerStyle = { display: "flex", flexWrap: "wrap", gap: "25px", justifyContent: "center" };
const relatedCardStyle = { border: "1px solid #e5e7eb", borderRadius: "15px", padding: "15px", width: "220px", textAlign: "center", backgroundColor: "#fff", boxShadow: "0 4px 10px rgba(0,0,0,0.05)", transition: 'transform 0.2s', cursor: 'pointer' };
const relatedImageStyle = { width: "100%", height: "160px", objectFit: "cover", borderRadius: "10px" };

export default ProductDetailPage;