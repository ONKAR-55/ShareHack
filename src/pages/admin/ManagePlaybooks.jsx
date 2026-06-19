import { useState } from 'react';
import { Edit, Trash2, CheckCircle, User, Eye } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { playbooksData, userCreatedPlaybooks } from '../../data/mock/playbooks';

const ManagePlaybooks = () => {
  const navigate = useNavigate();
  // Combine official and community playbooks
  const allPlaybooksInitial = [
    ...playbooksData.map(p => ({ ...p, type: 'Official' })),
    ...userCreatedPlaybooks.map(p => ({ ...p, type: 'Community' }))
  ];

  const [playbooks, setPlaybooks] = useState(allPlaybooksInitial);

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this playbook?')) {
      setPlaybooks(playbooks.filter(p => p.id !== id));
    }
  };

  return (
    <div className="bg-gray-900/50 border border-gray-800 rounded-2xl p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-bold text-white">Manage Playbooks</h2>
        <div className="flex items-center gap-4">
          <div className="relative">
            <input 
              type="text" 
              placeholder="Search playbooks..." 
              className="bg-gray-950 border border-gray-800 rounded-lg px-4 py-2 text-sm text-white focus:outline-none focus:border-gray-600 w-64"
            />
          </div>
          <button className="px-4 py-2 bg-gray-800 hover:bg-gray-700 text-white rounded-lg text-sm font-medium transition-colors whitespace-nowrap">
            + Create Playbook
          </button>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-gray-800 text-gray-400 text-sm">
              <th className="py-3 px-4 font-semibold w-1/2">Playbook Name</th>
              <th className="py-3 px-4 font-semibold">Category</th>
              <th className="py-3 px-4 font-semibold">Type</th>
              <th className="py-3 px-4 font-semibold text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="text-sm">
            {playbooks.map((pb) => (
              <tr key={pb.id} className="border-b border-gray-800/50 hover:bg-gray-800/20 transition-colors">
                <td className="py-3 px-4 font-medium text-white">{pb.title}</td>
                <td className="py-3 px-4 text-gray-400">{pb.category}</td>
                <td className="py-3 px-4">
                  <span className={`flex w-max items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold ${
                    pb.type === 'Official' 
                      ? 'bg-blue-500/10 text-blue-400 border border-blue-500/20'
                      : 'bg-gray-800 text-gray-400 border border-gray-700'
                  }`}>
                    {pb.type === 'Official' ? <CheckCircle size={12} /> : <User size={12} />}
                    {pb.type}
                  </span>
                </td>
                <td className="py-3 px-4 text-right">
                  <div className="flex items-center justify-end gap-2">
                    <button onClick={() => navigate(`/playbooks/${pb.id}`)} className="p-1.5 text-gray-400 hover:text-white hover:bg-gray-800 rounded transition-colors" title="View">
                      <Eye size={16} />
                    </button>
                    <button onClick={() => handleDelete(pb.id)} className="p-1.5 text-gray-400 hover:text-red-400 hover:bg-red-500/10 rounded transition-colors" title="Delete">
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
