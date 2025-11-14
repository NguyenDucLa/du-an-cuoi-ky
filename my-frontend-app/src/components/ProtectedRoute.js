import React from 'react';
import { Navigate } from 'react-router-dom';

function ProtectedRoute({ children }) {
  console.log("--- PROTECTED ROUTE ĐANG KIỂM TRA ---"); // Camera số 1
  
  const token = localStorage.getItem('token');
  
  console.log("Token tìm thấy:", token); // Camera số 2

  if (!token) {
    console.error("Lỗi: Không tìm thấy token! Đang chuyển hướng về /login..."); // Camera báo động
    return <Navigate to="/login" />;
  }

  console.log("Thành công: Token hợp lệ. Cho phép truy cập."); // Camera báo OK
  return children;
}

export default ProtectedRoute;