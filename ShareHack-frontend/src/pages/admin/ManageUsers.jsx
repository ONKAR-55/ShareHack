import { useState, useEffect } from 'react';
import { ShieldBan, Trash2, ExternalLink, ShieldAlert } from 'lucide-react';
import { adminService } from '../../services/admin.service';
import { useNavigate } from 'react-router-dom';

const ManageUsers = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const data = await adminService.getUsers();
        setUsers(data);
      } catch (error) {
        console.error("Failed to fetch users", error);
      } finally {
        setLoading(false);
      }
    };
    fetchUsers();
  }, []);

  const handleViewProfile = (id) => {
    navigate(`/admin/users/${id}`);
  }

  const handleSuspendToggle = async (id, currentStatus) => {
    try {
      const newStatus = !currentStatus;
      await adminService.updateUser(id, { isActive: newStatus });
      setUsers(users.map(u => u._id === id ? { ...u, isActive: newStatus } : u));
    } catch (error) {
      console.error("Failed to update user status", error);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to permanently delete this user?')) {
      try {
        await adminService.deleteUser(id);
        setUsers(users.filter(u => u._id !== id));
      } catch (error) {
        console.error("Failed to delete user", error);
      }
    }
  };

  const filteredUsers = users.filter(u => 
    u.username.toLowerCase().includes(search.toLowerCase()) || 
    u.email.toLowerCase().includes(search.toLowerCase())
  );

  if (loading) return <div className="text-gray-400 p-6">Loading users...</div>;

  return (
    <div className="bg-gray-900/50 border border-gray-800 rounded-2xl p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-bold text-white">Manage Users</h2>
        <div className="relative">
          <input 
            type="text" 
            placeholder="Search users..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="bg-gray-950 border border-gray-800 rounded-lg px-4 py-2 text-sm text-white focus:outline-none focus:border-gray-600 w-64"
          />
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-gray-800 text-gray-400 text-sm">
              <th className="py-3 px-4 font-semibold">User</th>
              <th className="py-3 px-4 font-semibold">Joined Date</th>
              <th className="py-3 px-4 font-semibold text-center">Role</th>
              <th className="py-3 px-4 font-semibold">Status</th>
              <th className="py-3 px-4 font-semibold text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="text-sm">
            {filteredUsers.map((user) => (
              <tr key={user._id} className={`border-b border-gray-800/50 hover:bg-gray-800/20 transition-colors ${!user.isActive ? 'opacity-70' : ''}`}>
                <td className="py-3 px-4">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-gray-800 border border-gray-700 flex items-center justify-center text-lg overflow-hidden">
                      {user.avatar && !user.avatar.includes('default') ? (
                         <img src={user.avatar} alt="avatar" className="w-full h-full object-cover" />
                      ) : (
                         <span>{user.username.charAt(0).toUpperCase()}</span>
                      )}
                    </div>
                    <span className="font-medium text-white">{user.username}</span>
                  </div>
                </td>
                <td className="py-3 px-4 text-gray-400">{new Date(user.createdAt).toLocaleDateString()}</td>
                <td className="py-3 px-4 text-gray-400 text-center font-medium capitalize">{user.role}</td>
                <td className="py-3 px-4">
                  <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${
                    user.isActive ? 'bg-green-500/10 text-green-500' : 'bg-red-500/10 text-red-500'
                  }`}>
                    {user.isActive ? 'Active' : 'Suspended'}
                  </span>
                </td>
                <td className="py-3 px-4 text-right">
                  <div className="flex items-center justify-end gap-2">
                    <button 
                      onClick={() => handleViewProfile(user._id)} 
                      className="p-1.5 text-gray-400 hover:text-white hover:bg-gray-800 rounded transition-colors" 
                      title="View Profile">
                      <ExternalLink size={16} />
                    </button>
                    <button 
                      onClick={() => handleSuspendToggle(user._id, user.isActive)} 
                      className={`p-1.5 rounded transition-colors ${
                        !user.isActive 
                          ? 'text-yellow-500 hover:bg-yellow-500/10' 
                          : 'text-gray-400 hover:text-yellow-500 hover:bg-yellow-500/10'
                      }`} 
                      title={!user.isActive ? "Unsuspend User" : "Suspend User"}
                    >
                      {!user.isActive ? <ShieldAlert size={16} /> : <ShieldBan size={16} />}
                    </button>
                    <button onClick={() => handleDelete(user._id)} className="p-1.5 text-gray-400 hover:text-red-400 hover:bg-red-500/10 rounded transition-colors" title="Delete User">
                      <Trash2 size={16} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ManageUsers;
