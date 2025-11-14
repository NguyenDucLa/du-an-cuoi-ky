import React, { useState, useEffect } from 'react';
import { useNavigate, Link, useLocation } from 'react-router-dom';
import { login } from '../Services/apiService'; // <-- Giữ lại service của bạn

function LoginPage() {
  // --- Giữ lại toàn bộ phần State và Logic của bạn ---
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    if (location.state && location.state.message) {
      setSuccessMessage(location.state.message);
      // Xóa state khỏi location để không hiển thị lại khi refresh
      window.history.replaceState({}, document.title)
    }
  }, [location]);

  const handleLogin = async (e) => {
    e.preventDefault();
    setError(''); // Xóa lỗi cũ khi submit lại
    setSuccessMessage(''); // Xóa thông báo cũ khi submit lại
    try {
      const response = await login(username, password);
      localStorage.setItem('token', response.data.token);
      navigate('/home');
    } catch (err) {
      setError('❌ Sai tài khoản hoặc mật khẩu!');
    }
  };

  // --- Thay thế toàn bộ phần return bằng giao diện từ file mẫu ---
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "100vh",
        background: "linear-gradient(135deg, #74ABE2, #5563DE)",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <div
        style={{
          background: "#fff",
          padding: "40px",
          borderRadius: "12px",
          boxShadow: "0 6px 15px rgba(0,0,0,0.2)",
          width: "350px",
          textAlign: "center",
        }}
      >
        <h2 style={{ color: "#333", marginBottom: "20px" }}>🔑 Đăng nhập</h2>
        
        {/* Kết hợp phần hiển thị thông báo của bạn vào giao diện mới */}
        {successMessage && (
          <p style={{ color: "green", fontWeight: "bold", marginBottom: "15px" }}>
            ✅ {successMessage}
          </p>
        )}
        {error && (
          <p style={{ color: "red", fontWeight: "bold", marginBottom: "15px" }}>
            {error}
          </p>
        )}

        <form onSubmit={handleLogin}>
          <div style={{ marginBottom: "15px", textAlign: "left" }}>
            <label style={{ fontWeight: "bold" }}>Tên đăng nhập</label>
            {/* Kết nối input với state 'username' của bạn */}
            <input
              type="text"
              name="username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
              style={{
                width: "100%",
                padding: "10px",
                borderRadius: "8px",
                border: "1px solid #ccc",
                marginTop: "5px",
              }}
            />
          </div>

          <div style={{ marginBottom: "20px", textAlign: "left" }}>
            <label style={{ fontWeight: "bold" }}>Mật khẩu</label>
            {/* Kết nối input với state 'password' của bạn */}
            <input
              type="password"
              name="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              style={{
                width: "100%",
                padding: "10px",
                borderRadius: "8px",
                border: "1px solid #ccc",
                marginTop: "5px",
              }}
            />
          </div>

          <button
            type="submit"
            style={{
              width: "100%",
              background: "#5563DE",
              color: "#fff",
              padding: "10px",
              border: "none",
              borderRadius: "8px",
              cursor: "pointer",
              fontWeight: "bold",
              transition: "0.3s",
            }}
            onMouseOver={(e) => (e.target.style.background = "#4051C8")}
            onMouseOut={(e) => (e.target.style.background = "#5563DE")}
          >
            Đăng nhập
          </button>
        </form>

        <p style={{ marginTop: "15px" }}>
          Chưa có tài khoản?{" "}
          {/* SỬA LẠI: Dùng component <Link> của bạn thay vì thẻ <a> */}
          <Link to="/register" style={{ color: "#5563DE", fontWeight: "bold" }}>
            Đăng ký ngay
          </Link>
        </p>
      </div>
    </div>
  );
}

export default LoginPage;