import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { register } from '../Services/apiService';

function RegisterPage() {
  // --- Bước 1: Sửa lại tên các state cho đồng bộ ---
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState(''); // <-- ĐÃ SỬA: từ name thành fullName
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('');
  const [phone, setPhone] = useState('');       // <-- ĐÃ SỬA: từ phoneNumber thành phone
  const [error, setError] = useState('');
  
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    
    // --- Bước 2: Sửa lại đối tượng gửi đi API ---
    const userData = {
      username,
      password,
      fullName, // <-- ĐÃ SỬA
      email,
      address,
      phone     // <-- ĐÃ SỬA
    };

    try {
      await register(userData);
      navigate('/login', { state: { message: '✅ Đăng ký thành công! Vui lòng đăng nhập.' } });
    } catch (err) {
      if (err.response && err.response.data && typeof err.response.data === 'string') {
        setError(err.response.data);
      } else if (err.response && err.response.data && err.response.data.message) {
        setError(err.response.data.message);
      } else {
        setError("❌ Không thể đăng ký. Username hoặc Email có thể đã tồn tại.");
      }
      console.error("Registration failed:", err.response || err);
    }
  };

  const inputStyle = {
    display: "block",
    width: "100%",
    padding: "10px",
    marginBottom: "10px",
    border: "1px solid #ccc",
    borderRadius: "8px",
    boxSizing: 'border-box'
  };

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
        <h2 style={{ color: "#333", marginBottom: "20px" }}>📝 Đăng ký tài khoản</h2>
        
        {error && <p style={{ color: "red", fontWeight: "bold", marginBottom: '15px' }}>{error}</p>}
        
        <form onSubmit={handleSubmit}>
          {/* --- Bước 3: Sửa lại các input --- */}
          <input
            type="text"
            name="username"
            placeholder="Tên đăng nhập"
            value={username}
            onChange={e => setUsername(e.target.value)}
            required
            style={inputStyle}
          />
          <input
            type="password"
            name="password"
            placeholder="Mật khẩu"
            value={password}
            onChange={e => setPassword(e.target.value)}
            required
            style={inputStyle}
          />
          <input
            type="text"
            name="fullName" // <-- ĐÃ SỬA
            placeholder="Họ và tên"
            value={fullName} // <-- ĐÃ SỬA
            onChange={e => setFullName(e.target.value)} // <-- ĐÃ SỬA
            required
            style={inputStyle}
          />
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            required
            style={inputStyle}
          />
          <input
            type="text"
            name="address"
            placeholder="Địa chỉ"
            value={address}
            onChange={e => setAddress(e.target.value)}
            style={inputStyle}
          />
          <input
            type="text"
            name="phone" // <-- ĐÃ SỬA
            placeholder="Số điện thoại"
            value={phone} // <-- ĐÃ SỬA
            onChange={e => setPhone(e.target.value)} // <-- ĐÃ SỬA
            style={inputStyle}
          />

          <button
            type="submit"
            style={{
              width: "100%",
              background: "#4caf50",
              color: "white",
              padding: "12px",
              border: "none",
              borderRadius: "8px",
              cursor: "pointer",
              fontWeight: "bold",
              marginTop: "10px",
              transition: "0.3s",
            }}
            onMouseOver={(e) => (e.target.style.background = "#45a049")}
            onMouseOut={(e) => (e.target.style.background = "#4caf50")}
          >
            Đăng ký
          </button>
        </form>
        <p style={{ marginTop: "15px" }}>
          Đã có tài khoản?{" "}
          <Link to="/login" style={{ color: "#5563DE", fontWeight: "bold" }}>
            Đăng nhập
          </Link>
        </p>
      </div>
    </div>
  );
}

export default RegisterPage;