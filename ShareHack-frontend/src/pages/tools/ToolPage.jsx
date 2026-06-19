import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Terminal, CheckCircle2, AlertTriangle, List, Shield, Layout, Settings, BookOpen, Star } from 'lucide-react';
import { toolsData, userSubmittedTools } from '../../data/mock/tools';
import { motion } from 'framer-motion';

const ToolPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  
  const allTools = [...toolsData, ...userSubmittedTools];
  const tool = allTools.find(t => t.id === id) || allTools[0];

  return (
    <div className="w-full max-w-6xl mx-auto px-4 py-8">
      {/* Top Nav */}
      <button 
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 text-gray-400 hover:text-red-400 transition-colors mb-8 font-medium"
      >
        <ArrowLeft size={20} />
        <span>Back to Tools</span>
      </button>

      {/* Header Info */}
      <div className="bg-gray-900/50 border border-gray-800 rounded-2xl p-8 mb-8 backdrop-blur-sm relative overflow-hidden shadow-lg">
        <div className="absolute top-0 left-0 w-1.5 h-full bg-red-500" />
        
        <div className="flex justify-between items-start mb-6">
          <div className="flex gap-3">
            <span className="px-4 py-1.5 rounded-full text-xs font-semibold bg-gray-800 text-gray-300 border border-gray-700">
              {tool.category}
            </span>
            <span className={`px-4 py-1.5 rounded-full text-xs font-semibold ${
              tool.difficulty === 'Beginner' ? 'bg-green-500/10 text-green-400 border border-green-500/20' : 
              tool.difficulty === 'Intermediate' ? 'bg-yellow-500/10 text-yellow-400 border border-yellow-500/20' :
              'bg-red-500/10 text-red-400 border border-red-500/20'
            }`}>
              {tool.difficulty}
            </span>
          </div>
          <div className="flex gap-3 items-center">
            {tool.officialWebsite && (
              <a href={tool.officialWebsite} target="_blank" rel="noreferrer" className="flex items-center gap-2 text-red-400 hover:text-red-300 font-medium bg-red-500/10 px-4 py-1.5 rounded-full border border-red-500/20">
                 Official Website
              </a>
            )}
            <button className="flex items-center gap-1.5 px-3 py-1.5 bg-yellow-500/10 hover:bg-yellow-500/20 text-yellow-400 rounded-full border border-yellow-500/20 transition-colors text-sm font-semibold">
              <Star size={16} /> Rate
            </button>
          </div>
        </div>
        
        <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 tracking-tight">{tool.name}</h1>
        <p className="text-lg md:text-xl text-gray-400 leading-relaxed max-w-3xl">
          {tool.shortDescription}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Main Content Column */}
        <div className="lg:col-span-2 space-y-8">
          
          {/* Installation */}
          <motion.section 
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
            className="bg-gray-900/30 border border-gray-800 rounded-xl p-6"
          >
            <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-2 border-b border-gray-800 pb-4">
              <Settings className="text-red-500" /> Installation
            </h2>
            <div className="space-y-6">
              <div>
                <h3 className="text-gray-300 font-medium mb-2">Linux</h3>
                <div className="bg-gray-950 border border-gray-800 rounded-lg p-4 font-mono text-sm text-green-400 shadow-inner">
                  {tool.installation.linux}
                </div>
              </div>
              <div>
                <h3 className="text-gray-300 font-medium mb-2">Windows</h3>
                <div className="bg-gray-950 border border-gray-800 rounded-lg p-4 font-mono text-sm text-gray-400 shadow-inner">
                  {tool.installation.windows}
                </div>
              </div>
              <div>
                <h3 className="text-gray-300 font-medium mb-2">Mac</h3>
                <div className="bg-gray-950 border border-gray-800 rounded-lg p-4 font-mono text-sm text-green-400 shadow-inner">
                  {tool.installation.mac}
                </div>
              </div>
            </div>
          </motion.section>

          {/* Common Commands */}
          <motion.section 
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
            className="bg-gray-900/30 border border-gray-800 rounded-xl p-6"
          >
            <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-2 border-b border-gray-800 pb-4">
              <Terminal className="text-red-500" /> Common Commands
            </h2>
            <div className="space-y-6">
              {tool.commands.map((cmd, idx) => (
                <div key={idx} className="bg-gray-950/80 border border-gray-800 rounded-lg overflow-hidden">
                  <div className="bg-gray-900 px-4 py-3 border-b border-gray-800 flex items-center gap-2">
                    <Terminal size={14} className="text-gray-500" />
                    <code className="text-red-400 font-mono text-sm">{cmd.cmd}</code>
                  </div>
                  <div className="p-4 text-gray-400 text-sm">
                    <span className="text-gray-300 font-medium block mb-1">Description:</span>
                    {cmd.description}
                  </div>
                </div>
              ))}
            </div>
          </motion.section>

          {/* Common Errors */}
          <motion.section 
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
            className="bg-gray-900/30 border border-gray-800 rounded-xl p-6"
          >
            <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-2 border-b border-gray-800 pb-4">
              <AlertTriangle className="text-yellow-500" /> Common Errors
            </h2>
            <div className="space-y-4">
              {tool.commonErrors.map((err, idx) => (
                <div key={idx} className="bg-gray-950/80 border border-gray-800 rounded-lg p-5">
                  <h3 className="text-red-400 font-medium mb-2">{err.error}</h3>
                  <p className="text-gray-400 text-sm">
                    <span className="text-gray-300 font-medium">Solution: </span>
                    {err.solution}
                  </p>
                </div>
              ))}
            </div>
          </motion.section>

        </div>

        {/* Sidebar Column */}
        <div className="space-y-6">
          
          {/* Prerequisites */}
          <motion.section 
            initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 }}
            className="bg-gray-900/50 border border-gray-800 rounded-xl p-6"
          >
            <h2 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
              <List className="text-red-500" size={20} /> Prerequisites
            </h2>
            <ul className="space-y-3">
              {tool.prerequisites.map((req, idx) => (
                <li key={idx} className="flex items-center gap-3 text-gray-400 text-sm">
                  <CheckCircle2 size={16} className="text-green-500 shrink-0" /> {req}
                </li>
              ))}
            </ul>
          </motion.section>

          {/* Expected Outputs */}
          <motion.section 
            initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }}
            className="bg-gray-900/50 border border-gray-800 rounded-xl p-6"
          >
            <h2 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
              <Layout className="text-red-500" size={20} /> Expected Outputs
            </h2>
            <ul className="space-y-3">
              {tool.expectedOutputs.map((out, idx) => (
                <li key={idx} className="flex items-center gap-3 text-gray-400 text-sm">
                  <CheckCircle2 size={16} className="text-green-500 shrink-0" /> {out}
                </li>
              ))}
            </ul>
          </motion.section>

          {/* Used In Playbooks */}
          <motion.section 
            initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3 }}
            className="bg-gray-900/50 border border-gray-800 rounded-xl p-6"
          >
            <h2 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
              <BookOpen className="text-blue-500" size={20} /> Used In Playbooks
            </h2>
            <div className="flex flex-wrap gap-2">
              {tool.usedInPlaybooks.map((pb, idx) => (
                <span key={idx} className="px-3 py-1.5 bg-blue-500/10 text-blue-400 border border-blue-500/20 rounded-lg text-sm transition-colors cursor-default">
                  {pb}
                </span>
              ))}
            </div>
          </motion.section>
        </div>
      </div>
    </div>
  );
};

export default ToolPage;
