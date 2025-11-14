import React, { useState, useEffect } from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { checkAdmin } from '../Services/apiService';

const AdminRoute = () => {
    const [isAdmin, setIsAdmin] = useState(false);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const verifyAdmin = async () => {
            try {
                const response = await checkAdmin();
                // API trả về { "isAdmin": true/false }
                setIsAdmin(response.data.isAdmin);
            } catch (error) {
                console.error("Verification failed:", error);
                setIsAdmin(false); // Nếu có lỗi, coi như không phải admin
            } finally {
                setLoading(false);
            }
        };

        verifyAdmin();
    }, []);

    if (loading) {
        // Hiển thị một màn hình chờ trong khi đang kiểm tra quyền
        return <div>Verifying access...</div>;
    }

    // Nếu là admin, cho phép truy cập (hiển thị các route con)
    // Nếu không, chuyển hướng về trang chủ
    return isAdmin ? <Outlet /> : <Navigate to="/home" />;
};

export default AdminRoute;