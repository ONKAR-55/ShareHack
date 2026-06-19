import { useState } from 'react';
import { CheckCircle, XCircle, Edit, Trash2, Eye } from 'lucide-react';
import { toolsData, userSubmittedTools as initialSubmittedTools } from '../../data/mock/tools';
import { useNavigate } from 'react-router-dom';

const ManageTools = () => {
  const navigate = useNavigate();
  // Combine all tools for admin view
  const allToolsInitial = [
    ...toolsData.map(t => ({ ...t, status: 'Approved', type: 'Official' })),
    ...initialSubmittedTools.map(t => ({ ...t, type: 'User Submitted' }))
  ];

  const [tools, setTools] = useState(allToolsInitial);

  const handleApprove = (id) => {
    setTools(tools.map(t => t.id === id ? { ...t, status: 'Approved' } : t));
  };

  const handleReject = (id) => {
    setTools(tools.map(t => t.id === id ? { ...t, status: 'Rejected' } : t));
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this tool?')) {
      setTools(tools.filter(t => t.id !== id));
    }
  };

  return (
    <div className="bg-gray-900/50 border border-gray-800 rounded-2xl p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-bold text-white">Manage Tools</h2>
        <div className="flex items-center gap-4">
          <div className="relative">
            <input 
              type="text" 
              placeholder="Search tools..." 
              className="bg-gray-950 border border-gray-800 rounded-lg px-4 py-2 text-sm text-white focus:outline-none focus:border-gray-600 w-64"
            />
          </div>
          <button className="px-4 py-2 bg-gray-800 hover:bg-gray-700 text-white rounded-lg text-sm font-medium transition-colors whitespace-nowrap">
            + Create Tool
          </button>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-gray-800 text-gray-400 text-sm">
              <th className="py-3 px-4 font-semibold">Tool Name</th>
              <th className="py-3 px-4 font-semibold">Category</th>
              <th className="py-3 px-4 font-semibold">Type</th>
              <th className="py-3 px-4 font-semibold">Status</th>
              <th className="py-3 px-4 font-semibold text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="text-sm">
            {tools.map((tool) => (
              <tr key={tool.id} className="border-b border-gray-800/50 hover:bg-gray-800/20 transition-colors">
                <td className="py-3 px-4 font-medium text-white">{tool.name}</td>
                <td className="py-3 px-4 text-gray-400">{tool.category}</td>
                <td className="py-3 px-4 text-gray-400">
                  <span className={`px-2 py-1 rounded text-xs ${tool.type === 'Official' ? 'bg-blue-500/10 text-blue-400' : 'bg-purple-500/10 text-purple-400'}`}>
                    {tool.type}
                  </span>
                </td>
                <td className="py-3 px-4">
                  <span className={`font-semibold ${
                    tool.status === 'Approved' ? 'text-green-500' :
                    tool.status === 'Pending' ? 'text-yellow-500' : 'text-red-500'
                  }`}>
                    {tool.status}
                  </span>
                </td>
                <td className="py-3 px-4 text-right">
                  <div className="flex items-center justify-end gap-2">
                    {tool.status === 'Pending' && (
                      <>
                        <button onClick={() => handleApprove(tool.id)} className="p-1.5 text-green-500 hover:bg-green-500/10 rounded transition-colors" title="Approve">
                          <CheckCircle size={16} />
                        </button>
                        <button onClick={() => handleReject(tool.id)} className="p-1.5 text-red-500 hover:bg-red-500/10 rounded transition-colors" title="Reject">
                          <XCircle size={16} />
                        </button>
                        <button onClick={() => navigate(`/tools/${tool.id}`)} className='p-1.5 text-gray-400 hover:text-white hover:bg-gray-800 rounded transition-colors' title='View Tool'><Eye size={16} /></button>
                      </>
                    )}
                    <button onClick={() => handleDelete(tool.id)} className="p-1.5 text-gray-400 hover:text-red-400 hover:bg-red-500/10 rounded transition-colors" title="Delete">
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

export default ManageTools;
