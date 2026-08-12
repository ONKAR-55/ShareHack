import { useState, useEffect } from 'react';
import { Edit, Trash2, CheckCircle, XCircle, User, Eye } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { playbooksService } from '../../services/playbooks.service';

const ManagePlaybooks = () => {
  const navigate = useNavigate();
  const [playbooks, setPlaybooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  useEffect(() => {
    const fetchPlaybooks = async () => {
      try {
        const data = await playbooksService.getPlaybooks();
        setPlaybooks(data);
      } catch (error) {
        console.error("Failed to fetch playbooks", error);
      } finally {
        setLoading(false);
      }
    };
    fetchPlaybooks();
  }, []);

  const handleApprove = async (id) => {
    try {
      await playbooksService.updatePlaybook(id, { status: 'Approved' });
      setPlaybooks(playbooks.map(p => p._id === id ? { ...p, status: 'Approved' } : p));
    } catch (error) {
      console.error("Failed to approve playbook", error);
    }
  };

  const handleReject = async (id) => {
    try {
      await playbooksService.updatePlaybook(id, { status: 'Rejected' });
      setPlaybooks(playbooks.map(p => p._id === id ? { ...p, status: 'Rejected' } : p));
    } catch (error) {
      console.error("Failed to reject playbook", error);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this playbook?')) {
      try {
        await playbooksService.deletePlaybook(id);
        setPlaybooks(playbooks.filter(p => p._id !== id));
      } catch (error) {
        console.error("Failed to delete playbook", error);
      }
    }
  };

  const filteredPlaybooks = playbooks.filter(p => 
    p.title.toLowerCase().includes(search.toLowerCase()) || 
    p.category.toLowerCase().includes(search.toLowerCase())
  );

  if (loading) return <div className="text-gray-400 p-6">Loading playbooks...</div>;

  return (
    <div className="bg-gray-900/50 border border-gray-800 rounded-2xl p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-bold text-white">Manage Playbooks</h2>
        <div className="flex items-center gap-4">
          <div className="relative">
            <input 
              type="text" 
              placeholder="Search playbooks..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="bg-gray-950 border border-gray-800 rounded-lg px-4 py-2 text-sm text-white focus:outline-none focus:border-gray-600 w-64"
            />
          </div>
          <button onClick={() => navigate('/workspace/create-playbook')} className="px-4 py-2 bg-gray-800 hover:bg-gray-700 text-white rounded-lg text-sm font-medium transition-colors whitespace-nowrap">
            + Create Playbook
          </button>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-gray-800 text-gray-400 text-sm">
              <th className="py-3 px-4 font-semibold w-1/3">Playbook Name</th>
              <th className="py-3 px-4 font-semibold">Category</th>
              <th className="py-3 px-4 font-semibold">Type</th>
              <th className="py-3 px-4 font-semibold">Status</th>
              <th className="py-3 px-4 font-semibold text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="text-sm">
            {filteredPlaybooks.map((pb) => (
              <tr key={pb._id} className="border-b border-gray-800/50 hover:bg-gray-800/20 transition-colors">
                <td className="py-3 px-4 font-medium text-white">{pb.title}</td>
                <td className="py-3 px-4 text-gray-400">{pb.category}</td>
                <td className="py-3 px-4">
                  <span className={`flex w-max items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold ${
                    pb.isOfficial 
                      ? 'bg-blue-500/10 text-blue-400 border border-blue-500/20'
                      : 'bg-gray-800 text-gray-400 border border-gray-700'
                  }`}>
                    {pb.isOfficial ? <CheckCircle size={12} /> : <User size={12} />}
                    {pb.isOfficial ? 'Official' : 'Community'}
                  </span>
                </td>
                <td className="py-3 px-4">
                  <span className={`font-semibold ${
                    pb.status === 'Approved' ? 'text-green-500' :
                    pb.status === 'Pending' ? 'text-yellow-500' : 'text-red-500'
                  }`}>
                    {pb.status}
                  </span>
                </td>
                <td className="py-3 px-4 text-right">
                  <div className="flex items-center justify-end gap-2">
                    {pb.status === 'Pending' && (
                      <>
                        <button onClick={() => handleApprove(pb._id)} className="p-1.5 text-green-500 hover:bg-green-500/10 rounded transition-colors" title="Approve">
                          <CheckCircle size={16} />
                        </button>
                        <button onClick={() => handleReject(pb._id)} className="p-1.5 text-red-500 hover:bg-red-500/10 rounded transition-colors" title="Reject">
                          <XCircle size={16} />
                        </button>
                      </>
                    )}
                    <button onClick={() => navigate(`/playbooks/${pb.slug}`)} className="p-1.5 text-gray-400 hover:text-white hover:bg-gray-800 rounded transition-colors" title="View">
                      <Eye size={16} />
                    </button>
                    <button onClick={() => handleDelete(pb._id)} className="p-1.5 text-gray-400 hover:text-red-400 hover:bg-red-500/10 rounded transition-colors" title="Delete">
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

export default ManagePlaybooks;
