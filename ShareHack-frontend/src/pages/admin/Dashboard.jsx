import { useState } from 'react';
import { motion } from 'framer-motion';
import { Users, BookOpen, Terminal, AlertCircle, CheckCircle, XCircle, Eye, Edit, Trash2 } from 'lucide-react';
import { mockUsers } from '../../data/mock/userProfile';
import { playbooksData, userCreatedPlaybooks } from '../../data/mock/playbooks';
import { toolsData, userSubmittedTools } from '../../data/mock/tools';
import { useNavigate } from 'react-router-dom';

const Dashboard = () => {
  const totalUsers = mockUsers.length;
  const totalPlaybooks = playbooksData.length + userCreatedPlaybooks.length;
  const totalTools = toolsData.length + userSubmittedTools.length;

  const pendingTools = userSubmittedTools.filter(t => t.status === 'Pending');
  const pendingPlaybooks = userCreatedPlaybooks.filter(p => !p.isOfficial); // Let's treat unofficial playbooks as needing review for demo
  const pendingReviews = pendingTools.length + pendingPlaybooks.length;

  const statCards = [
    { title: "Total Users", value: totalUsers, icon: <Users size={20} /> },
    { title: "Total Playbooks", value: totalPlaybooks, icon: <BookOpen size={20} /> },
    { title: "Total Tools", value: totalTools, icon: <Terminal size={20} /> },
    { title: "Pending Reviews", value: pendingReviews, icon: <AlertCircle size={20} className="text-yellow-500" /> },
  ];

  const navigate = useNavigate();

  const allToolsInitial = [
    ...toolsData.map(t => ({ ...t, status: 'Approved', type: 'Official' })),
    ...userSubmittedTools.map(t => ({ ...t, type: 'User Submitted' }))
  ];

  const [tools, setTools] = useState(allToolsInitial);

  const handleApprove = (id) => {
    setTools(tools.map(t => t.id === id ? { ...t, status: 'Approved' } : t));
  };

  const handleReject = (id) => {
    setTools(tools.map(t => t.id === id ? { ...t, status: 'Rejected' } : t));
  };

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
                  <div key={tool.id} className="bg-gray-950 border border-gray-800 rounded-lg p-4 flex justify-between items-center">
                    <div>
                      <h4 className="font-bold text-white text-sm">{tool.name}</h4>
                      <p className="text-xs text-gray-500">{tool.category}</p>
                    </div>
                    <div className='gap-2 flex flex-row items-center'>
                      <button onClick={() => handleApprove(tool.id)} className="p-1.5 text-green-500 hover:bg-green-500/10 rounded transition-colors" title="Approve">
                        <CheckCircle size={16} />
                      </button>
                      <button onClick={() => handleReject(tool.id)} className="p-1.5 text-red-500 hover:bg-red-500/10 rounded transition-colors" title="Reject">
                        <XCircle size={16} />
                      </button>
                      <button onClick={() => navigate(`/tools/${tool.id}`)} className='p-1.5 text-gray-400 hover:text-white hover:bg-gray-800 rounded transition-colors' title='View Tool'><Eye size={16} /></button>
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
                  <div key={pb.id} className="bg-gray-950 border border-gray-800 rounded-lg p-4 flex justify-between items-center">
                    <div>
                      <h4 className="font-bold text-white text-sm">{pb.title}</h4>
                      <p className="text-xs text-gray-500">by User</p>
                    </div>
                    <div className='gap-2 flex flex-row items-center'>
                      <button onClick={() => navigate(`/playbooks/${pb.id}`)} className='p-1.5 text-gray-400 hover:text-white hover:bg-gray-800 rounded transition-colors' title='View Playbook'><Eye size={16} /></button>
                      <button className='p-1.5 text-gray-400 hover:text-white hover:bg-gray-800 rounded transition-colors' title='Delete Playbook'><Trash2 size={16} /></button>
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
