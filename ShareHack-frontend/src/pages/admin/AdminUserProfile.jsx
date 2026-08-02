import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, User, ShieldBan, Trash2 } from 'lucide-react';
import { adminService } from '../../services/admin.service';

const AdminUserProfile = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const users = await adminService.getUsers();
        const foundUser = users.find(u => u._id === id);
        setUser(foundUser);
      } catch (error) {
        console.error("Failed to fetch user", error);
      } finally {
        setLoading(false);
      }
    };
    fetchUser();
  }, [id]);

  const handleSuspendToggle = async () => {
    try {
      const newStatus = !user.isActive;
      await adminService.updateUser(user._id, { isActive: newStatus });
      setUser({ ...user, isActive: newStatus });
    } catch (error) {
      console.error("Failed to update user status", error);
    }
  };

  const handleDelete = async () => {
    if (window.confirm('Are you sure you want to permanently delete this user?')) {
      try {
        await adminService.deleteUser(user._id);
        navigate('/admin/users');
      } catch (error) {
        console.error("Failed to delete user", error);
      }
    }
  };

  if (loading) {
    return <div className="text-center p-12 text-gray-400">Loading user profile...</div>;
  }

  if (!user) {
    return (
      <div className="text-center p-12 text-gray-400">
        User not found.
        <button onClick={() => navigate(-1)} className="mt-4 text-blue-400 hover:text-blue-300 block w-full">Go Back</button>
      </div>
    );
  }

  return (
    <div className="w-full max-w-4xl mx-auto space-y-6">
      <button 
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors font-medium"
      >
        <ArrowLeft size={18} /> Back to Users
      </button>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gray-900/50 border border-gray-800 rounded-2xl p-8 backdrop-blur-sm shadow-lg flex flex-col md:flex-row gap-8 items-start relative overflow-hidden"
      >
        <div className="absolute top-0 left-0 w-full h-1.5 bg-linear-to-r from-gray-500 to-gray-700" />
        
        <div className="w-32 h-32 rounded-full bg-gray-800 border-4 border-gray-900 flex items-center justify-center text-6xl shadow-lg shrink-0 overflow-hidden">
          {user.avatar && !user.avatar.includes('default') ? (
             <img src={user.avatar} alt="avatar" className="w-full h-full object-cover" />
          ) : (
             <span>{user.username.charAt(0).toUpperCase()}</span>
          )}
        </div>

        <div className="flex-1">
          <div className="flex justify-between items-start mb-4">
            <div>
              <h1 className="text-3xl font-bold text-white mb-2">{user.username}</h1>
              <p className="text-gray-400 flex items-center gap-2 text-sm font-medium">
                <User size={16} /> ID: {user._id}
              </p>
              <p className="text-gray-400 flex items-center gap-2 text-sm font-medium mt-1">
                {user.email}
              </p>
            </div>
            <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${
              user.isActive ? 'bg-green-500/10 text-green-500 border border-green-500/20' : 'bg-red-500/10 text-red-500 border border-red-500/20'
            }`}>
              {user.isActive ? 'Active' : 'Suspended'}
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 bg-gray-950 border border-gray-800 rounded-xl p-4 mb-6">
            <div>
              <p className="text-gray-500 text-xs font-semibold uppercase mb-1">Joined</p>
              <p className="text-white font-medium">{new Date(user.createdAt).toLocaleDateString()}</p>
            </div>
            <div>
              <p className="text-gray-500 text-xs font-semibold uppercase mb-1">Role</p>
              <p className="text-white font-medium capitalize">{user.role}</p>
            </div>
          </div>

          <div className="flex gap-4">
            <button onClick={handleSuspendToggle} className="flex items-center gap-2 px-4 py-2 bg-yellow-500/10 hover:bg-yellow-500/20 text-yellow-500 border border-yellow-500/20 rounded-lg text-sm font-medium transition-colors cursor-pointer">
              <ShieldBan size={16} /> {!user.isActive ? 'Unsuspend Account' : 'Suspend Account'}
            </button>
            <button onClick={handleDelete} className="flex items-center gap-2 px-4 py-2 bg-red-500/10 hover:bg-red-500/20 text-red-500 border border-red-500/20 rounded-lg text-sm font-medium transition-colors cursor-pointer">
              <Trash2 size={16} /> Delete Account
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default AdminUserProfile;
