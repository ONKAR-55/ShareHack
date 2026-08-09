import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Save, UserX, Shield, Mail, Key, User } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { authService } from '../../services/auth.service';
import { useNavigate } from 'react-router-dom';

const Settings = () => {
  const { user, deleteAccount: performDelete, updateProfile } = useAuth();

  const [formData, setFormData] = useState({
    username: user?.username || '',
    bio: user?.bio || '',
    email: user?.email || '',
    isPublic: true,
  });

  const [errors, setErrors] = useState({});
  const [successMsg, setSuccessMsg] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    if (user) {
      setFormData({
        username: user.username || '',
        bio: user.bio || '',
        email: user.email || '',
        isPublic: true,
      });
    }
  }, [user]);

  const validate = () => {
    const newErrors = {};
    if (!formData.username.trim()) newErrors.username = "Username is required";
    else if (formData.username.length < 3) newErrors.username = "Username must be at least 3 characters";

    if (!formData.email.trim()) newErrors.email = "Email is required";
    else if (!/^\S+@\S+\.\S+$/.test(formData.email)) newErrors.email = "Please enter a valid email";

    if (formData.bio?.length > 150) newErrors.bio = "Bio must be under 150 characters";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSave = async (e) => {
    e.preventDefault();
    if (validate()) {
      setLoading(true);
      try {
        const response = await updateProfile(formData);
        if (response.user) {
          // Optionally update the context here if your AuthContext exposes a method.
        }
        setSuccessMsg("Settings saved successfully!");
        setTimeout(() => setSuccessMsg(""), 3000);
      } catch (err) {
        console.error("Failed to update profile", err);
        setErrors({ submit: err.response?.data?.message || "Failed to update profile" });
      } finally {
        setLoading(false);
      }
    }
  };
  
  const handleDeleteAccount = async () => {
    if(!window.confirm("Are you sure you want to permanently delete your account? This action cannot be undone.")) {
      return;
    }
    setLoading(true);
    try {
      // Call the extracted context method directly
      await performDelete();
      setSuccessMsg("Account deleted successfully!");
      setTimeout(() => setSuccessMsg(""), 3000);
      navigate('/');
    } catch (err) {
      console.error("Failed to delete account", err);
      setErrors({ submit: err.response?.data?.message || "Failed to delete account" });
    } finally {
      setLoading(false);
    }
  };

return (
  <div className="space-y-8 max-w-3xl">
    <div>
      <h2 className="text-2xl font-bold text-white mb-2">Account Settings</h2>
      <p className="text-gray-400">Manage your profile details and privacy preferences.</p>
    </div>

    <motion.form
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      onSubmit={handleSave}
      className="space-y-8"
    >
      {/* Profile Info Section */}
      <section className="bg-gray-900/50 border border-gray-800 rounded-2xl p-6 backdrop-blur-sm shadow-lg">
        <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2 border-b border-gray-800 pb-4">
          <User className="text-purple-500" size={20} /> Public Profile
        </h3>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-400 mb-1">Username</label>
            <input
              type="text"
              value={formData.username}
              onChange={(e) => setFormData({ ...formData, username: e.target.value })}
              className={`w-full bg-gray-950 border ${errors.username ? 'border-red-500' : 'border-gray-800'} rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-purple-500`}
            />
            {errors.username && <p className="text-red-500 text-xs mt-1">{errors.username}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-400 mb-1">Bio</label>
            <textarea
              value={formData.bio}
              onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
              className={`w-full bg-gray-950 border ${errors.bio ? 'border-red-500' : 'border-gray-800'} rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-purple-500 h-24 resize-none`}
            />
            <div className="flex justify-between mt-1">
              {errors.bio ? (
                <p className="text-red-500 text-xs">{errors.bio}</p>
              ) : (
                <p className="text-gray-500 text-xs">Brief description for your profile.</p>
              )}
              <span className={`text-xs ${formData.bio.length > 150 ? 'text-red-500' : 'text-gray-500'}`}>
                {formData.bio.length}/150
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Account Details Section */}
      <section className="bg-gray-900/50 border border-gray-800 rounded-2xl p-6 backdrop-blur-sm shadow-lg">
        <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2 border-b border-gray-800 pb-4">
          <Shield className="text-blue-500" size={20} /> Account Details
        </h3>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-400 mb-1 items-center gap-2">
              <Mail size={14} /> Email Address
            </label>
            <input
              type="email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className={`w-full bg-gray-950 border ${errors.email ? 'border-red-500' : 'border-gray-800'} rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-blue-500`}
            />
            {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
          </div>

          <div className="pt-2">
            <button type="button" onClick={() => navigate("/auth/change-password")} className="text-sm font-medium text-blue-400 hover:text-blue-300 flex items-center gap-2 transition-colors">
              <Key size={16} /> Change Password
            </button>
          </div>

          <div className="flex items-center justify-between pt-4 border-t border-gray-800">
            <div>
              <p className="font-medium text-white text-sm">Public Profile</p>
              <p className="text-xs text-gray-500">Allow others to see what you have contributed in the community.</p>
            </div>
            <button
              type="button"
              onClick={() => setFormData({ ...formData, isPublic: !formData.isPublic })}
              className={`w-12 h-6 rounded-full transition-colors relative ${formData.isPublic ? 'bg-purple-500' : 'bg-gray-700'}`}
            >
              <span className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-transform ${formData.isPublic ? 'left-7' : 'left-1'}`} />
            </button>
          </div>
        </div>
      </section>

      <div className="flex items-center justify-between">
        <button
          type="submit"
          className="flex items-center gap-2 px-6 py-2.5 bg-purple-600 hover:bg-purple-500 text-white font-medium rounded-lg transition-colors shadow-[0_0_15px_rgba(168,85,247,0.3)]"
        >
          <Save size={18} /> Save Changes
        </button>

        {successMsg && (
          <span className="text-green-400 font-medium animate-pulse">{successMsg}</span>
        )}
      </div>
    </motion.form>

    {/* Danger Zone */}
    <section className="bg-red-900/10 border border-red-500/20 rounded-2xl p-6 backdrop-blur-sm mt-12">
      <h3 className="text-lg font-bold text-red-400 mb-2 flex items-center gap-2">
        <UserX size={20} /> Danger Zone
      </h3>
      <p className="text-gray-400 text-sm mb-4">
        Once you delete your account, there is no going back. Please be certain.
      </p>
      <button disabled={loading} onClick={handleDeleteAccount} className="px-4 py-2 border border-red-500/50 text-red-400 hover:bg-red-500/10 hover:border-red-500 rounded-lg text-sm font-medium transition-colors cursor-pointer">
        Delete Account
      </button>
    </section>
    {loading && (
      <div className="fixed inset-0 bg-black/50 flex items-center justify-center">
        <div className="w-4 h-4 border-2 border-gray-300 border-t-purple-600 rounded-full animate-spin"></div>
        <span>Loading...</span>
      </div>
    )}
  </div>
);
};

export default Settings;
