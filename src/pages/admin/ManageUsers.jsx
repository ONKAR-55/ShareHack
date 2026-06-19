import { useState } from 'react';
import { ShieldBan, Trash2, ExternalLink, ShieldAlert } from 'lucide-react';
import { mockUsers } from '../../data/mock/userProfile';
import { useNavigate } from 'react-router-dom';

const ManageUsers = () => {
  const [users, setUsers] = useState(mockUsers);
  const navigate = useNavigate();

  const handleViewProfile = (id) => {
    navigate(`/admin/users/${id}`);
  }

  const handleSuspendToggle = (id) => {
    setUsers(users.map(u => {
      if (u.id === id) {
        return { ...u, status: u.status === 'Active' ? 'Suspended' : 'Active' };
      }
      return u;
    }));
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to permanently delete this user?')) {
      setUsers(users.filter(u => u.id !== id));
    }
  };

  return (
    <div className="bg-gray-900/50 border border-gray-800 rounded-2xl p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-bold text-white">Manage Users</h2>
        <div className="relative">
          <input 
            type="text" 
            placeholder="Search users..." 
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
              <th className="py-3 px-4 font-semibold text-center">Strategies</th>
              <th className="py-3 px-4 font-semibold">Status</th>
              <th className="py-3 px-4 font-semibold text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="text-sm">
            {users.map((user) => (
              <tr key={user.id} className={`border-b border-gray-800/50 hover:bg-gray-800/20 transition-colors ${user.status === 'Suspended' ? 'opacity-70' : ''}`}>
                <td className="py-3 px-4">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-gray-800 border border-gray-700 flex items-center justify-center text-lg">
                      {user.avatar}
                    </div>
                    <span className="font-medium text-white">{user.username}</span>
                  </div>
                </td>
                <td className="py-3 px-4 text-gray-400">{user.joinedDate}</td>
                <td className="py-3 px-4 text-gray-400 text-center font-medium">{user.strategiesCount}</td>
                <td className="py-3 px-4">
                  <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${
                    user.status === 'Active' ? 'bg-green-500/10 text-green-500' : 'bg-red-500/10 text-red-500'
                  }`}>
                    {user.status}
                  </span>
                </td>
                <td className="py-3 px-4 text-right">
                  <div className="flex items-center justify-end gap-2">
                    <button 
                      onClick={() => handleViewProfile(user.id)} 
                      className="p-1.5 text-gray-400 hover:text-white hover:bg-gray-800 rounded transition-colors" 
                      title="View Profile">
                      <ExternalLink size={16} />
                    </button>
                    <button 
                      onClick={() => handleSuspendToggle(user.id)} 
                      className={`p-1.5 rounded transition-colors ${
                        user.status === 'Suspended' 
                          ? 'text-yellow-500 hover:bg-yellow-500/10' 
                          : 'text-gray-400 hover:text-yellow-500 hover:bg-yellow-500/10'
                      }`} 
                      title={user.status === 'Suspended' ? "Unsuspend User" : "Suspend User"}
                    >
                      {user.status === 'Suspended' ? <ShieldAlert size={16} /> : <ShieldBan size={16} />}
                    </button>
                    <button onClick={() => handleDelete(user.id)} className="p-1.5 text-gray-400 hover:text-red-400 hover:bg-red-500/10 rounded transition-colors" title="Delete User">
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
