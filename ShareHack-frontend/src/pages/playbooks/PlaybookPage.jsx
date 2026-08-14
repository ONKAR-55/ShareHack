import { useParams, useNavigate, Link } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, Clock, ShieldAlert, Terminal, CheckCircle, User, Trash, Edit } from 'lucide-react';
import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { playbooksService } from '../../services/playbooks.service';
import { useAuth } from '../../context/AuthContext';

const PlaybookPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  
  const [playbook, setPlaybook] = useState(null);
  const [loading, setLoading] = useState(true);

  const { user } = useAuth();

  useEffect(() => {
    const fetchPlaybook = async () => {
      const cached = sessionStorage.getItem(`sharehack_playbook_${id}`);
      if (cached) {
        setPlaybook(JSON.parse(cached));
        setLoading(false);
      } else {
        setLoading(true);
      }

      try {
        const data = await playbooksService.getPlaybookBySlug(id);
        setPlaybook(data);
        sessionStorage.setItem(`sharehack_playbook_${id}`, JSON.stringify(data));
      } catch (error) {
        console.error("Failed to load playbook", error);
      } finally {
        setLoading(false);
      }
    };
    fetchPlaybook();
  }, [id]);

  const storageKey = `sharehack_playbook_${id}_progress`;
  
  const [completedSteps, setCompletedSteps] = useState(() => {
    const saved = localStorage.getItem(storageKey);
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem(storageKey, JSON.stringify(completedSteps));
  }, [completedSteps, storageKey]);

  const toggleComplete = (stepId) => {
    setCompletedSteps(prev => 
      prev.includes(stepId) ? prev.filter(id => id !== stepId) : [...prev, stepId]
    );
  };

  const isOwner = user?._id && playbook?.createdBy._id &&  (
    typeof playbook.createdBy === 'object' ? 
      playbook.createdBy._id?.toString() === user._id?.toString() : 
      playbook.createdBy?.toString() === user._id?.toString()
  );

  const isAdmin = user?.role === 'admin';
  const canEdit = isOwner || isAdmin;

  const handleDelete = async () => {
    if (!canEdit) return;
    if (!confirm('Are you sure you want to delete this playbook?')) return;
    try {
      await playbooksService.deletePlaybook(playbook._id);
      sessionStorage.removeItem(`sharehack_playbook_${playbook._id}`);
      navigate('/playbooks');
    } catch (error) {
      console.error("Failed to delete playbook", error);
    }
  }

  const progressPercentage = playbook?.steps?.length ? (completedSteps.length / playbook.steps.length) * 100 : 0;

  if (loading) return <div className="w-full max-w-8xl mx-auto px-4 py-8 text-white text-center">Loading playbook...</div>;
  if (!playbook) return <div className="w-full max-w-8xl mx-auto px-4 py-8 text-white text-center">Playbook not found.</div>;

  return (
    <div className="w-full max-w-8xl mx-auto px-4 py-8">
      {/* Top Nav */}
      <button 
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 text-gray-400 hover:text-blue-400 transition-colors mb-8 font-medium"
      >
        <ArrowLeft size={20} />
        <span>Back to Playbooks</span>
      </button>

      {/* Header Info */}
      <div className="bg-gray-900/50 border border-gray-800 rounded-2xl p-8 mb-10 backdrop-blur-sm relative overflow-hidden shadow-lg">
        <div className="absolute top-0 left-0 w-1.5 h-full bg-blue-500" />
        <div className="flex justify-between items-start mb-6 flex-wrap gap-4">
          <div className="flex gap-3">
            <span className={`flex items-center gap-1.5 px-4 py-1.5 rounded-full text-sm font-semibold ${
              playbook.isOfficial 
                ? 'bg-blue-500/10 text-blue-400 border border-blue-500/20'
                : 'bg-gray-800 text-gray-400 border border-gray-700'
            }`}>
              {playbook.isOfficial ? <CheckCircle size={14} /> : <User size={14} />}
              {playbook.isOfficial ? 'Official Playbook' : 'Community Playbook'}
            </span>
          </div>
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-2 text-gray-400 font-medium">
              <Clock size={18} />
              {playbook.estimatedTime || 'Self-paced'}
            </span>
          </div>
        </div>
        <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 tracking-tight">{playbook.title}</h1>
        <p className="text-lg md:text-xl text-gray-400 leading-relaxed max-w-3xl">
          {playbook.description}
        </p>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Left Sidebar: Progress Tracker */}
        <div className="w-full lg:w-1/4 shrink-0">
          <div className="sticky top-24 bg-gray-900/50 border border-gray-800 rounded-xl p-6 backdrop-blur-sm shadow-lg">
            <h3 className="font-bold text-white mb-6 text-xl">Progress Tracker</h3>
            
            <div className="mb-6">
              <div className="flex justify-between text-sm mb-2 text-gray-400">
                <span>Completion</span>
                <span>{Math.round(progressPercentage)}%</span>
              </div>
              <div className="w-full bg-gray-800 rounded-full h-2">
                <div 
                  className="bg-blue-500 h-2 rounded-full transition-all duration-500 shadow-[0_0_10px_rgba(59,130,246,0.5)]" 
                  style={{ width: `${progressPercentage}%` }}
                />
              </div>
            </div>

            <div className="space-y-2">
              {playbook.steps.map((step, index) => {
                const isCompleted = completedSteps.includes(step._id);
                return (
                  <div key={step._id} className="flex items-start gap-3 relative pb-4">
                    {/* Vertical Line for timeline effect */}
                    {index !== playbook.steps.length - 1 && (
                      <div className={`absolute top-7 left-3 w-0.5 h-full -ml-px ${isCompleted ? 'bg-blue-500/50' : 'bg-gray-800'}`} />
                    )}
                    
                    <button 
                      onClick={() => toggleComplete(step._id)}
                      className="mt-1 relative z-10 focus:outline-none shrink-0"
                    >
                      {isCompleted ? (
                        <CheckCircle size={24} className="text-blue-500 bg-gray-900 rounded-full shadow-[0_0_10px_rgba(59,130,246,0.3)]" />
                      ) : (
                        <div className="w-6 h-6 rounded-full border-2 border-gray-600 bg-gray-900 flex items-center justify-center text-[10px] text-gray-500 hover:border-blue-400 transition-colors">
                          {step.stepNumber}
                        </div>
                      )}
                    </button>
                    <div className="flex-1 mt-1">
                      <p className={`text-sm font-medium transition-colors ${isCompleted ? 'text-gray-500 line-through' : 'text-gray-300'}`}>
                        {step.title}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
            <div>
              {canEdit && (
                <button onClick={() => navigate(`/playbooks/${playbook.slug}/edit`)} className="mt-6 bg-blue-500/10 text-blue-400 hover:bg-blue-500/20 hover:text-blue-300 w-full py-2.5 rounded-lg font-bold transition-all border border-blue-500/20 flex items-center justify-center gap-2">
                  <Edit size={16} />
                  Edit Playbook
                </button>
              )}
              {canEdit && (
                <button onClick={handleDelete} className="mt-6 bg-red-500/10 text-red-400 hover:bg-red-500/20 hover:text-red-300 w-full py-2.5 rounded-lg font-bold transition-all border border-red-500/20 flex items-center justify-center gap-2">
                  <Trash size={16} />
                  Delete Playbook
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Right Main Content: Methodology Steps */}
        <div className="w-full lg:w-3/4 space-y-6">
          <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
            <Terminal className="text-blue-500" />
            Methodology Steps
          </h2>
          
          {playbook.steps?.map((step) => {
            const isCompleted = completedSteps.includes(step._id);
            return (
              <motion.div 
                key={step._id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: step.stepNumber * 0.1 }}
                className={`group flex gap-6 bg-gray-900/30 border ${isCompleted ? 'border-blue-500/30 bg-blue-900/10' : 'border-gray-800'} hover:border-blue-500/50 rounded-xl p-6 transition-all shadow-sm`}
              >
                <div className="flex flex-col items-center shrink-0">
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg border transition-colors ${
                    isCompleted 
                      ? 'bg-blue-500 text-white border-blue-400 shadow-[0_0_15px_rgba(59,130,246,0.5)]' 
                      : 'bg-blue-500/10 text-blue-400 border-blue-500/20 group-hover:bg-blue-500/20'
                  }`}>
                    {isCompleted ? <CheckCircle2 size={24} /> : step.stepNumber}
                  </div>
                </div>
                
                <div className="flex-1 pb-2">
                  <h3 className={`text-2xl font-bold mb-4 ${isCompleted ? 'text-blue-400' : 'text-white'}`}>
                    Step {step.stepNumber}: {step.title}
                  </h3>
                  
                  <div className="mb-6 space-y-2">
                    {step.description?.map((desc, idx) => (
                      <div key={idx} className="text-gray-300 flex items-start gap-3">
                        <span className="text-blue-500 font-bold mt-1 shrink-0">•</span>
                        <span className="leading-relaxed">{desc}</span>
                      </div>
                    ))}
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                    {/* Tools Box */}
                    <div className="bg-gray-950/80 rounded-xl p-5 border border-gray-800">
                      <h4 className="text-sm font-semibold text-gray-300 mb-4 flex items-center gap-2">
                        <ShieldAlert size={16} className="text-yellow-500" />
                        Recommended Tools
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {step.recommendedTools?.map(tool => (
                          <Link 
                            key={tool._id || tool.id}
                            to={`/tools/${tool.slug}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="px-3 py-3 bg-gray-800/80 hover:bg-blue-500/20 hover:text-blue-400 hover:border-blue-500/50 text-gray-300 rounded-md text-sm border border-blue-500/30 transition-colors inline-block"
                          >
                            {tool.name}
                          </Link>
                        ))}
                        {step.customTools?.map((toolName, idx) => (
                          <span 
                            key={`custom-${idx}`}
                            className="px-3 py-3 bg-gray-800/80 text-gray-300 rounded-md text-sm border border-gray-600 inline-block cursor-default"
                            title="Custom Tool"
                          >
                            {toolName}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Expected Output Box */}
                    <div className="bg-gray-950/80 rounded-xl p-5 border border-gray-800">
                      <h4 className="text-sm font-semibold text-gray-300 mb-4 flex items-center gap-2">
                        <CheckCircle size={16} className="text-green-500" />
                        Expected Output
                      </h4>
                      <ul className="space-y-2">
                        {step.expectedOutput?.map((output, idx) => (
                          <li key={idx} className="text-gray-400 text-sm flex items-center gap-2">
                            <span className="text-green-500/70 text-xs">✓</span> {output}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                  
                  <button 
                    onClick={() => toggleComplete(step._id)}
                    className={`flex items-center gap-2 font-medium transition-colors border px-5 py-2.5 rounded-lg ${
                      isCompleted 
                      ? 'text-blue-400 border-gray-700 hover:text-white hover:border-gray-500'
                      : 'text-gray-400 border-blue-500/30 hover:bg-blue-500/10 hover:border-blue-500/60'
                    }`}
                  >
                    <CheckCircle2 size={18} className={isCompleted ? 'text-blue-400' : 'text-gray-500'} />
                    {isCompleted ? 'Mark as Incomplete' : 'Mark as Completed'}
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default PlaybookPage;
