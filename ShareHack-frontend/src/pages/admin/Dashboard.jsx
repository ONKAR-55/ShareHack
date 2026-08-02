import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Users, BookOpen, Terminal, AlertCircle, CheckCircle, XCircle, Eye, Trash2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { adminService } from '../../services/admin.service';

const Dashboard = () => {
  const [stats, setStats] = useState({ users: 0, playbooks: 0, tools: 0, strategies: 0, pendingContent: 0 });
  const [pendingTools, setPendingTools] = useState([]);
  const [pendingPlaybooks, setPendingPlaybooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const statsData = await adminService.getStats();
        setStats({
          users: statsData.users,
          playbooks: statsData.playbooks.total,
          tools: statsData.tools.total,
          strategies: statsData.strategies.total,
          pendingContent: statsData.tools.pending + statsData.strategies.pending
        });

        const contentData = await adminService.getPendingContent();
        setPendingTools(contentData.tools || []);
        // In this implementation, strategies are used as playbooks pending content
        setPendingPlaybooks(contentData.strategies || []); 
      } catch (error) {
        console.error("Failed to load admin dashboard data", error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const handleStatusUpdate = async (type, id, status) => {
    try {
      await adminService.updateContentStatus(type, id, status);
      if (type === 'tools') {
        setPendingTools(pendingTools.filter(t => t._id !== id));
      } else if (type === 'playbooks') {
        setPendingPlaybooks(pendingPlaybooks.filter(p => p._id !== id));
      }
      setStats(prev => ({ ...prev, pendingContent: prev.pendingContent - 1 }));
    } catch (error) {
      console.error("Failed to update status", error);
    }
  };

  if (loading) return <div className="text-white">Loading dashboard...</div>;

  const statCards = [
    { title: "Total Users", value: stats.users, icon: <Users size={20} /> },
    { title: "Total Playbooks", value: stats.playbooks, icon: <BookOpen size={20} /> },
    { title: "Total Tools", value: stats.tools, icon: <Terminal size={20} /> },
    { title: "Pending Reviews", value: stats.pendingContent, icon: <AlertCircle size={20} className="text-yellow-500" /> },
  ];

  return (
    <div className="space-y-8">
      {/* Top Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4 ">
        {statCards.map((stat, idx) => (
          <motion.div
            key={stat.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            className="bg-gray-900/80 border border-gray-800 rounded-xl p-5 flex flex-col items-center justify-center text-center"
          >
            <div className="text-gray-400 mb-2">{stat.icon}</div>
            <h3 className="text-2xl font-bold text-white mb-1">{stat.value}</h3>
            <p className="text-xs text-gray-500 uppercase tracking-wider font-semibold">{stat.title}</p>
          </motion.div>
        ))}
      </div>

      {/* Pending Submissions */}
      <div className="bg-gray-900/50 border border-gray-800 rounded-2xl p-6">
        <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-2 border-b border-gray-800 pb-4">
          <AlertCircle className="text-yellow-500" size={24} /> Pending Submissions
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Pending Tools */}
          <div>
            <h3 className="text-lg font-bold text-gray-300 mb-4">Submitted Tools</h3>
            {pendingTools.length > 0 ? (
              <div className="space-y-3">
                {pendingTools.map(tool => (
                  <div key={tool._id} className="bg-gray-950 border border-gray-800 rounded-lg p-4 flex justify-between items-center">
                    <div>
                      <h4 className="font-bold text-white text-sm">{tool.name}</h4>
                      <p className="text-xs text-gray-500">{tool.category}</p>
                    </div>
                    <div className='gap-2 flex flex-row items-center'>
                      <button onClick={() => handleStatusUpdate('tools', tool._id, 'Approved')} className="p-1.5 text-green-500 hover:bg-green-500/10 rounded transition-colors" title="Approve">
                        <CheckCircle size={16} />
                      </button>
                      <button onClick={() => handleStatusUpdate('tools', tool._id, 'Rejected')} className="p-1.5 text-red-500 hover:bg-red-500/10 rounded transition-colors" title="Reject">
                        <XCircle size={16} />
                      </button>
                      <button onClick={() => navigate(`/tools/${tool.slug}`)} className='p-1.5 text-gray-400 hover:text-white hover:bg-gray-800 rounded transition-colors' title='View Tool'><Eye size={16} /></button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-gray-500 text-sm">No pending tools.</p>
            )}
          </div>

          {/* Pending Playbooks */}
          <div>
            <h3 className="text-lg font-bold text-gray-300 mb-4">Submitted Playbooks</h3>
            {pendingPlaybooks.length > 0 ? (
              <div className="space-y-3">
                {pendingPlaybooks.map(pb => (
                  <div key={pb._id} className="bg-gray-950 border border-gray-800 rounded-lg p-4 flex justify-between items-center">
                    <div>
                      <h4 className="font-bold text-white text-sm">{pb.title}</h4>
                      <p className="text-xs text-gray-500">by {pb.createdBy?.username || 'Unknown'}</p>
                    </div>
                    <div className='gap-2 flex flex-row items-center'>
                      <button onClick={() => handleStatusUpdate('playbooks', pb._id, 'Approved')} className="p-1.5 text-green-500 hover:bg-green-500/10 rounded transition-colors" title="Approve">
                        <CheckCircle size={16} />
                      </button>
                      <button onClick={() => handleStatusUpdate('playbooks', pb._id, 'Rejected')} className="p-1.5 text-red-500 hover:bg-red-500/10 rounded transition-colors" title="Reject">
                        <XCircle size={16} />
                      </button>
                      <button onClick={() => navigate(`/playbooks/${pb.slug}`)} className='p-1.5 text-gray-400 hover:text-white hover:bg-gray-800 rounded transition-colors' title='View Playbook'><Eye size={16} /></button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-gray-500 text-sm">No pending playbooks.</p>
            )}
          </div>
        </div>
      </div>
    </div >
  );
};

export default Dashboard;
