import React from 'react';
import { Outlet } from 'react-router-dom';
import AdminSidebar from '../components/AdminSidebar';

const AdminLayout = () => {
    return (
        <div style={{ display: 'flex' }}>
            <AdminSidebar />
            <main style={{ flexGrow: 1, padding: '20px' }}>
                <Outlet /> {/* Đây là nơi nội dung của các trang admin sẽ hiển thị */}
            </main>
        </div>
    );
};

export default AdminLayout;