import { useState, useEffect } from 'react';
import { CheckCircle, XCircle, Edit, Trash2, Eye } from 'lucide-react';
import { toolsService } from '../../services/tools.service';
import { useNavigate } from 'react-router-dom';

const ManageTools = () => {
  const navigate = useNavigate();
  const [tools, setTools] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  useEffect(() => {
    const fetchTools = async () => {
      try {
        const data = await toolsService.getTools();
        setTools(data);
      } catch (error) {
        console.error("Failed to fetch tools", error);
      } finally {
        setLoading(false);
      }
    };
    fetchTools();
  }, []);

  const handleApprove = async (id) => {
    try {
      await toolsService.updateTool(id, { status: 'Approved' });
      setTools(tools.map(t => t._id === id ? { ...t, status: 'Approved' } : t));
    } catch (error) {
      console.error("Failed to approve tool", error);
    }
  };

  const handleReject = async (id) => {
    try {
      await toolsService.updateTool(id, { status: 'Rejected' });
      setTools(tools.map(t => t._id === id ? { ...t, status: 'Rejected' } : t));
    } catch (error) {
      console.error("Failed to reject tool", error);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this tool?')) {
      try {
        await toolsService.deleteTool(id);
        setTools(tools.filter(t => t._id !== id));
      } catch (error) {
        console.error("Failed to delete tool", error);
      }
    }
  };

  const filteredTools = tools.filter(t => 
    t.name.toLowerCase().includes(search.toLowerCase()) || 
    t.category.toLowerCase().includes(search.toLowerCase())
  );

  if (loading) return <div className="text-gray-400 p-6">Loading tools...</div>;

  return (
    <div className="bg-gray-900/50 border border-gray-800 rounded-2xl p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-bold text-white">Manage Tools</h2>
        <div className="flex items-center gap-4">
          <div className="relative">
            <input 
              type="text" 
              placeholder="Search tools..." 
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="bg-gray-950 border border-gray-800 rounded-lg px-4 py-2 text-sm text-white focus:outline-none focus:border-gray-600 w-64"
            />
          </div>
          <button onClick={() => navigate('/workspace/create-tool')} className="px-4 py-2 bg-gray-800 hover:bg-gray-700 text-white rounded-lg text-sm font-medium transition-colors whitespace-nowrap">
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
            {filteredTools.map((tool) => (
              <tr key={tool._id} className="border-b border-gray-800/50 hover:bg-gray-800/20 transition-colors">
                <td className="py-3 px-4 font-medium text-white">{tool.name}</td>
                <td className="py-3 px-4 text-gray-400">{tool.category}</td>
                <td className="py-3 px-4 text-gray-400">
                  <span className={`px-2 py-1 rounded text-xs ${tool.isOfficial ? 'bg-blue-500/10 text-blue-400' : 'bg-purple-500/10 text-purple-400'}`}>
                    {tool.isOfficial ? 'Official' : 'User Submitted'}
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
                        <button onClick={() => handleApprove(tool._id)} className="p-1.5 text-green-500 hover:bg-green-500/10 rounded transition-colors" title="Approve">
                          <CheckCircle size={16} />
                        </button>
                        <button onClick={() => handleReject(tool._id)} className="p-1.5 text-red-500 hover:bg-red-500/10 rounded transition-colors" title="Reject">
                          <XCircle size={16} />
                        </button>
                        <button onClick={() => navigate(`/tools/${tool.slug}`)} className='p-1.5 text-gray-400 hover:text-white hover:bg-gray-800 rounded transition-colors' title='View Tool'><Eye size={16} /></button>
                      </>
                    )}
                    <button onClick={() => handleDelete(tool._id)} className="p-1.5 text-gray-400 hover:text-red-400 hover:bg-red-500/10 rounded transition-colors" title="Delete">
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
