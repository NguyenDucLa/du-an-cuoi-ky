import React, { useState, useEffect, useCallback } from 'react';
import { getUserProfile, updateUserProfile } from '../Services/apiService';
import './ProfilePage.css';

const ProfilePage = () => {
    const [profile, setProfile] = useState(null);
    const [isEditing, setIsEditing] = useState(false);
    // Xóa dateOfBirth khỏi state
    const [formData, setFormData] = useState({
        fullName: '', email: '', address: '', phone: ''
    });
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    const fetchProfile = useCallback(async () => {
        try {
            setLoading(true);
            const response = await getUserProfile();
            const profileData = response.data;
            setProfile(profileData);
            // Xóa dateOfBirth khỏi form data
            setFormData({
                fullName: profileData.fullName || '',
                email: profileData.email || '',
                address: profileData.address || '',
                phone: profileData.phone || ''
            });
        } catch (err) {
            setError('Không thể tải thông tin cá nhân.');
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => { fetchProfile(); }, [fetchProfile]);

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSave = async (e) => {
        e.preventDefault();
        try {
            // formData giờ không còn dateOfBirth
            await updateUserProfile(formData);
            await fetchProfile();
            setIsEditing(false);
            alert('Cập nhật thông tin thành công!');
        } catch (err) {
            alert('Cập nhật thông tin thất bại.');
        }
    };

    if (loading) return <div className="profile-container"><h2>Đang tải...</h2></div>;
    if (error) return <div className="profile-container"><h2>{error}</h2></div>;
    if (!profile) return null;

    return (
        <div className="profile-container">
            <h1>Thông Tin Cá Nhân</h1>
            <div className="profile-card">
                <div className="profile-details">
                    {!isEditing ? (
                        <div className="profile-view">
                            <p><strong>Tên đăng nhập:</strong> {profile.username}</p>
                            <p><strong>Họ và tên:</strong> {profile.fullName || 'Chưa cập nhật'}</p>
                            <p><strong>Email:</strong> {profile.email}</p>
                            <p><strong>Địa chỉ:</strong> {profile.address || 'Chưa cập nhật'}</p>
                            <p><strong>Số điện thoại:</strong> {profile.phone || 'Chưa cập nhật'}</p>
                            {/* XÓA DÒNG HIỂN THỊ NGÀY SINH */}
                            <button className="edit-btn" onClick={() => setIsEditing(true)}>Chỉnh sửa</button>
                        </div>
                    ) : (
                        <form className="profile-edit" onSubmit={handleSave}>
                            <div className="form-group">
                                <label>Họ và tên</label>
                                <input type="text" name="fullName" value={formData.fullName} onChange={handleInputChange} />
                            </div>
                            <div className="form-group">
                                <label>Email</label>
                                <input type="email" name="email" value={formData.email} onChange={handleInputChange} />
                            </div>
                            <div className="form-group">
                                <label>Địa chỉ</label>
                                <input type="text" name="address" value={formData.address} onChange={handleInputChange} />
                            </div>
                            <div className="form-group">
                                <label>Số điện thoại</label>
                                <input type="tel" name="phone" value={formData.phone} onChange={handleInputChange} />
                            </div>
                            {/* XÓA INPUT NGÀY SINH */}
                            <div className="form-actions">
                                <button type="submit" className="save-btn">Lưu Thay Đổi</button>
                                <button type="button" className="cancel-btn" onClick={() => setIsEditing(false)}>Hủy</button>
                            </div>
                        </form>
                    )}
                </div>
            </div>
        </div>
    );
};

export default ProfilePage;