import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Terminal, CheckCircle2, AlertTriangle, List, Trash, Settings, Copy, Check, ChevronDown, ChevronUp } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { toolsService } from '../../services/tools.service';
import { useAuth } from '../../context/AuthContext';

const ToolPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  
  const [tool, setTool] = useState(null);
  const [loading, setLoading] = useState(true);
  const [copiedCmdId, setCopiedCmdId] = useState(null);
  const [isInstallExpanded, setIsInstallExpanded] = useState(false);

  const { user } = useAuth();

  const copyToClipboard = (text, id) => {
    navigator.clipboard.writeText(text);
    setCopiedCmdId(id);
    setTimeout(() => setCopiedCmdId(null), 2000);
  };

  useEffect(() => {
    const fetchTool = async () => {
      const cached = sessionStorage.getItem(`sharehack_tool_${id}`);
      if (cached) {
        setTool(JSON.parse(cached));
        setLoading(false);
      } else {
        setLoading(true);
      }

      try {
        const data = await toolsService.getToolBySlug(id);
        setTool(data);
        sessionStorage.setItem(`sharehack_tool_${id}`, JSON.stringify(data));
      } catch (error) {
        console.error("Failed to load tool", error);
      } finally {
        setLoading(false);
      }
    };
    fetchTool();
  }, [id]);

  const isOwner = user?._id && tool?.createdBy._id && (
    typeof tool?.createdBy === 'object' ? 
      tool.createdBy._id?.toString() === user._id?.toString() : 
      tool.createdBy?.toString() === user._id?.toString()
  );
  const isAdmin = user && user.role === 'admin';
  const canDelete = isOwner || isAdmin;

  const handleDelete = async () => {
    const confirmed = window.confirm('Are you sure you want to delete this tool? This action cannot be undone.')
    if (!confirmed) return;
    try {
      await toolsService.deleteTool(tool._id);
      sessionStorage.removeItem(`sharehack_tool_${tool._id}`);
      navigate('/workspace');
    } catch (error) {
    console.error("Failed to delete tool", error);
  }
  };

  if (loading) return <div className="w-full max-w-6xl mx-auto px-4 py-8 text-white text-center">Loading tool...</div>;
  if (!tool) return <div className="w-full max-w-6xl mx-auto px-4 py-8 text-white text-center">Tool not found.</div>;

  return (
    <div className="w-full max-w-8xl mx-auto px-4 py-8">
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
          </div>
          <div className="flex gap-3 items-center">
            {tool.officialWebsite && (
              <a href={tool.officialWebsite} target="_blank" rel="noreferrer" className="flex items-center gap-2 text-red-400 hover:text-red-300 font-medium bg-red-500/10 px-4 py-1.5 rounded-full border border-red-500/20">
                 Official Website
              </a>
            )}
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
            <div 
              className="flex items-center justify-between cursor-pointer group"
              onClick={() => setIsInstallExpanded(!isInstallExpanded)}
            >
              <h2 className="text-xl font-bold text-white flex items-center gap-2">
                <Settings className="text-red-500" /> Installation
              </h2>
              <button className="text-gray-400 group-hover:text-white transition-colors p-1 rounded-md bg-gray-800/50 group-hover:bg-gray-700">
                {isInstallExpanded ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
              </button>
            </div>
            
            <AnimatePresence>
              {isInstallExpanded && (
                <motion.div
                  initial={{ height: 0, opacity: 0, marginTop: 0 }}
                  animate={{ height: 'auto', opacity: 1, marginTop: 24 }}
                  exit={{ height: 0, opacity: 0, marginTop: 0 }}
                  className="overflow-hidden"
                >
                  <div className="space-y-6 pt-4 border-t border-gray-800">
                    {['linux', 'windows', 'macOS'].map(os => {
                      const installData = tool.installation?.[os];
                      // Check if there is actual installation data for this OS
                      if (!installData || (!installData.title && (!installData.steps || installData.steps.length === 0) && !installData.verificationCommand)) {
                        return null;
                      }
                      
                      return (
                        <div key={os}>
                          <h3 className="text-gray-300 font-medium mb-2 capitalize">{os === 'macOS' ? 'Mac' : os}</h3>
                          <div className="bg-gray-950 border border-gray-800 rounded-lg p-4 font-mono text-sm text-green-400 shadow-inner space-y-2">
                            {installData.title && <div className="text-gray-500 font-sans text-xs uppercase">{installData.title}</div>}
                            {installData.steps?.map((step, idx) => (
                              <div key={idx} className="break-all">{step}</div>
                            ))}
                            {installData.verificationCommand && (
                              <div className="mt-2 pt-2 border-t border-gray-800/50">
                                <span className="text-gray-500 font-sans text-xs uppercase block mb-1">Verify:</span>
                                <span className="text-blue-400">{installData.verificationCommand}</span>
                              </div>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.section>

          {/* Common Commands */}
          <motion.section 
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
            className="bg-gray-900/30 border border-gray-800 rounded-xl p-6"
          >
            <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-2 border-b border-gray-800 pb-4">
              <Terminal className="text-red-500" /> Commands
            </h2>
            <div className="space-y-6">
              {tool.commands?.map((cmd, idx) => (
                <div key={cmd.title} className="bg-gray-950/80 border border-gray-800 rounded-lg overflow-hidden">
                  <div className="bg-gray-900 px-4 py-3 border-b border-gray-800 flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2 overflow-x-auto">
                      <Terminal size={14} className="text-gray-500 shrink-0" />
                      <code className="text-red-400 font-mono text-md whitespace-nowrap">{cmd.command}</code>
                    </div>
                    <button 
                      onClick={() => copyToClipboard(cmd.command, cmd._id || idx)}
                      className="p-1.5 bg-gray-800 hover:bg-gray-700 text-gray-400 hover:text-white rounded-md transition-colors shrink-0"
                      title="Copy command"
                    >
                      {copiedCmdId === (cmd._id || idx) ? <Check size={14} className="text-green-500" /> : <Copy size={14} />}
                    </button>
                  </div>
                  <div className="p-4 text-gray-400 text-sm">
                    <span className="text-gray-300 font-medium block mb-1">Expected Output:</span>
                    {cmd.expectedOutputs}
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
              {tool.commonErrors?.map((err, idx) => (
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
              {tool.prerequisites?.map((req, idx) => (
                <li key={idx} className="flex items-center gap-3 text-gray-400 text-sm">
                  <CheckCircle2 size={16} className="text-green-500 shrink-0" /> {req}
                </li>
              ))}
            </ul>
          </motion.section>

           <div>
            {canDelete && (
              <button onClick={handleDelete} className="mt-6 bg-red-500/10 text-red-400 hover:bg-red-500/20 hover:text-red-300 w-full py-2.5 rounded-lg font-bold transition-all border border-red-500/20 flex items-center justify-center gap-2">
                <Trash size={16} />
                Delete Tool
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ToolPage;
