import React from 'react';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const ChangePassword = () => {
    const [formData, setFormData] = useState({
        currentPassword: "",
        newPassword: "",
    });
    const [errors, setErrors] = useState({});
    const [successMsg, setSuccessMsg] = useState("");
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();
    const { changePassword } = useAuth();

    const validatePassword = () => {
        const newErrors = {};
        if (!formData.currentPassword.trim()) newErrors.currentPassword = "Old password is required";
        else if (formData.currentPassword.length < 8) newErrors.currentPassword = "Old password must be at least 8 characters";

        if (!formData.newPassword.trim()) newErrors.newPassword = "New password is required";
        else if (formData.newPassword.length < 8) newErrors.newPassword = "New password must be at least 8 characters";

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleChangePassword = async (e) => {
        e.preventDefault();
        if (validatePassword()) {
            setLoading(true);
            try {
                const response = await changePassword(formData);
                if (response.success) {
                    setSuccessMsg("Password changed successfully!");
                    setTimeout(() => setSuccessMsg({}), 3000);
                    navigate('/profile');
                } else {
                    setErrors({ submit: response.message });
                }
            } catch (err) {
                setErrors({ submit: err.response?.data?.message || "Failed to change password" });
                setTimeout(() => setErrors({}), 3000);
            } finally {
                setLoading(false);
            }
        }
    };

    return (
        <div className="min-h-screen bg-black flex items-center justify-center p-4">
            <div className='w-full max-w-md bg-gray-900/80 border border-gray-800 rounded-2xl p-8 backdrop-blur-sm shadow-xl grid'>
                <h2 className="text-2xl font-bold text-white mb-2 flex justify-center">Change Password</h2>
                {errors.submit && (
                    <div className="mb-4 p-3 bg-red-500/10 border border-red-500/20 rounded-lg text-red-500 text-sm text-center">
                        {errors.submit}
                    </div>
                )}
                <form onSubmit={handleChangePassword} className="space-y-4 grid">
                    <div>
                        <label className="block text-sm font-medium text-gray-400 mb-1">Old Password</label>
                        <input
                            type="password"
                            name='currentPassword'
                            value={formData.currentPassword}
                            onChange={handleChange}
                            className={`w-full bg-gray-950 border ${errors.currentPassword ? 'border-red-500' : 'border-gray-800'} rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-purple-500`}
                        />
                        {errors.currentPassword && <p className="text-red-500 text-xs mt-1">{errors.currentPassword}</p>}
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-400 mb-1">New Password</label>
                        <input
                            type="password"
                            name='newPassword'
                            value={formData.newPassword}
                            onChange={handleChange}
                            className={`w-full bg-gray-950 border ${errors.newPassword ? 'border-red-500' : 'border-gray-800'} rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-purple-500`}
                        />
                        {errors.newPassword && <p className="text-red-500 text-xs mt-1">{errors.newPassword}</p>}
                    </div>
                    <button
                        type="submit"
                        disabled={loading}
                        className={`w-full bg-purple-600 hover:bg-purple-700 text-white font-bold py-2.5 rounded-lg transition-colors ${loading ? "opacity-50 cursor-not-allowed" : "opacity-100"}`}>
                        {loading ? (
                            <div className="flex items-center justify-center space-x-2">
                                <div className="w-4 h-4 border-2 border-gray-300 border-t-purple-600 rounded-full animate-spin"></div>
                                <span>Loading...</span>
                            </div>
                        ) : (
                            "Change Password"
                        )}
                    </button>
                </form>
            </div>
        </div>
    );
};

export default ChangePassword;