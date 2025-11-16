import React, { useEffect, useState } from 'react';
import { API_ENDPOINTS } from '../config/api';

const Profile = () => {
  const [user, setUser] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    vehicleNo: '',
    restaurantName: '',
  });
  const [loading, setLoading] = useState(false);
  const [updateLoading, setUpdateLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [showPasswordForm, setShowPasswordForm] = useState(false);
  const [passwords, setPasswords] = useState({ currentPassword: '', newPassword: '', confirmPassword: '' });
  const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;

  useEffect(() => {
    loadUserData();
  }, []);

  const loadUserData = async () => {
    try {
      setLoading(true);
      const userData = localStorage.getItem('user');
      if (userData) {
        const parsed = JSON.parse(userData);
        setUser(parsed);
        setFormData({
          name: parsed.name || '',
          email: parsed.email || '',
          phone: parsed.phone || '',
          vehicleNo: parsed.vehicleNo || '',
          restaurantName: parsed.restaurantName || '',
        });
      }
    } catch (e) {
      console.error('Failed to load user data from localStorage:', e);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    setError('');
    setSuccess('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setUpdateLoading(true);

    try {
      // Update only in localStorage for now, no backend endpoint exists
      const updatedUser = {
        ...(user || {}),
        name: formData.name,
        phone: formData.phone,
        vehicleNo: formData.vehicleNo,
        restaurantName: formData.restaurantName,
      };
      setUser(updatedUser);
      localStorage.setItem('user', JSON.stringify(updatedUser));
      setSuccess('Profile updated successfully!');
    } catch (err) {
      setError(err.message || 'Failed to update profile');
    } finally {
      setUpdateLoading(false);
    }
  };

  const handlePasswordChange = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!passwords.currentPassword || !passwords.newPassword || !passwords.confirmPassword) {
      setError('Please fill in all password fields.');
      return;
    }
    if (passwords.newPassword !== passwords.confirmPassword) {
      setError('New password and confirm password do not match.');
      return;
    }
    if (passwords.newPassword.length < 6) {
      setError('New password should be at least 6 characters long.');
      return;
    }

    try {
      const res = await fetch(API_ENDPOINTS.USER_PASSWORD, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify({
          currentPassword: passwords.currentPassword,
          newPassword: passwords.newPassword,
        }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data?.msg || 'Failed to update password');

      setSuccess('Password updated successfully!');
      setPasswords({ currentPassword: '', newPassword: '', confirmPassword: '' });
      setShowPasswordForm(false);
    } catch (err) {
      setError(err.message || 'Failed to update password');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-primary-50 via-white to-primary-50">
        <div className="container-custom section flex items-center justify-center py-12">
          <div className="text-center">
            <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-primary-500 mb-4"></div>
            <p className="text-gray-600">Loading profile...</p>
          </div>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-primary-50 via-white to-primary-50">
        <div className="container-custom section">
          <div className="card text-center py-12">
            <div className="text-6xl mb-4">👤</div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">No profile data</h3>
            <p className="text-gray-600">Please sign in to view your profile</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-primary-50 via-white to-primary-50">
      <div className="container-custom section">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-3xl font-bold text-primary-700 mb-2">Delivery Partner Profile</h2>
          <p className="text-gray-600 mb-8">Manage your account information</p>

          <div className="card">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* User ID */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                User ID
              </label>
              <input
                type="text"
                value={
                  (user && user.id && user.id.slice(-7)) ||
                  (user && user._id && user._id.slice(-7)) ||
                  'N/A'
                }
                disabled
                className="input bg-gray-50 cursor-not-allowed text-gray-500"
              />
            </div>

            {/* Name */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Full Name
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="input"
                placeholder="Enter your full name"
                required
              />
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Email Address
              </label>
              <input
                type="email"
                value={formData.email}
                disabled
                className="input bg-gray-50 cursor-not-allowed text-gray-500"
              />
            </div>

            {/* Phone */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Phone Number
              </label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                className="input"
                placeholder="Enter your phone number"
              />
            </div>

            {/* Vehicle Number */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Vehicle Number
              </label>
              <input
                type="text"
                name="vehicleNo"
                value={formData.vehicleNo}
                onChange={handleChange}
                className="input"
                placeholder="Enter vehicle number (e.g., KA-52-V-0432)"
              />
            </div>

            {/* Restaurant Name (for restaurant owners) */}
            {user.role === 'restaurantOwner' && (
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Restaurant Name
                </label>
                <input
                  type="text"
                  name="restaurantName"
                  value={formData.restaurantName}
                  onChange={handleChange}
                  className="input"
                  placeholder="Enter restaurant name"
                />
              </div>
            )}

            {/* Error Message */}
            {error && (
              <div className="p-3 bg-red-50 border border-red-200 rounded-lg">
                <p className="text-red-600 text-sm">{error}</p>
              </div>
            )}

            {/* Success Message */}
            {success && (
              <div className="p-3 bg-green-50 border border-green-200 rounded-lg">
                <p className="text-green-600 text-sm">{success}</p>
              </div>
            )}

            {/* Update Button */}
            <button
              type="submit"
              disabled={updateLoading}
              className="btn btn-primary w-full py-3 text-base"
            >
              {updateLoading ? 'Updating...' : 'Update'}
            </button>
          </form>

          {/* Password Reset Link */}
          <div className="mt-6 pt-6 border-t border-gray-200">
            <button
              onClick={() => setShowPasswordForm((prev) => !prev)}
              className="w-full py-2 text-sm text-primary-600 hover:text-primary-700 font-semibold transition-colors"
            >
              {showPasswordForm ? 'Cancel password change' : 'Want to change password? Reset Password'}
            </button>

            {showPasswordForm && (
              <form onSubmit={handlePasswordChange} className="mt-4 space-y-4 text-left">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1">Current Password</label>
                  <input
                    type="password"
                    value={passwords.currentPassword}
                    onChange={(e) => setPasswords((p) => ({ ...p, currentPassword: e.target.value }))}
                    className="input"
                    placeholder="Enter current password"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1">New Password</label>
                  <input
                    type="password"
                    value={passwords.newPassword}
                    onChange={(e) => setPasswords((p) => ({ ...p, newPassword: e.target.value }))}
                    className="input"
                    placeholder="Enter new password"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1">Confirm New Password</label>
                  <input
                    type="password"
                    value={passwords.confirmPassword}
                    onChange={(e) => setPasswords((p) => ({ ...p, confirmPassword: e.target.value }))}
                    className="input"
                    placeholder="Confirm new password"
                    required
                  />
                </div>
                <button
                  type="submit"
                  className="btn btn-primary w-full py-2 text-sm"
                >
                  Update Password
                </button>
              </form>
            )}
          </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
