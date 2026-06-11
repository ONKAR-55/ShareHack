import { useParams, useNavigate, Link } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, Clock, ShieldAlert, Terminal, CheckCircle, User } from 'lucide-react';
import { playbooksData } from '../../data/playbooks';
import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';

const PlaybookCard = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  
  const playbook = playbooksData.find(p => p.id === parseInt(id)) || playbooksData[0];

  const stepsData = [
    { 
      id: 1, 
      title: "Information Gathering", 
      goal: "Discover assets, endpoints and parameters.",
      tools: [
        { name: "Amass", id: "amass" },
        { name: "ffuf", id: "ffuf" },
        { name: "Burp Suite", id: "burp-suite" }
      ],
      expectedOutput: ["Subdomains", "Endpoints", "Parameters"]
    },
    { 
      id: 2, 
      title: "Vulnerability Scanning", 
      goal: "Identify potential misconfigurations and outdated software versions.",
      tools: [
        { name: "Nmap", id: "nmap" },
        { name: "Nuclei", id: "nuclei" }
      ],
      expectedOutput: ["Open Ports", "CVEs", "Misconfigurations"]
    },
    { 
      id: 3, 
      title: "Exploitation", 
      goal: "Attempt to exploit discovered vulnerabilities safely to verify impact.",
      tools: [
        { name: "Metasploit", id: "metasploit" },
        { name: "SQLmap", id: "sqlmap" }
      ],
      expectedOutput: ["Proof of Concept", "Confirmed Vulnerability"]
    },
    { 
      id: 4, 
      title: "Post Exploitation", 
      goal: "Determine the extent of the breach and potential pivot points.",
      tools: [
        { name: "BloodHound", id: "bloodhound" }
      ],
      expectedOutput: ["Attack Paths", "Privilege Escalation Vectors"]
    },
    { 
      id: 5, 
      title: "Reporting", 
      goal: "Document findings, steps to reproduce, and mitigation strategies.",
      tools: [
        { name: "ShareHack Builder", id: "builder" }
      ],
      expectedOutput: ["Executive Summary", "Technical Details", "Remediation"]
    },
  ];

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

  const progressPercentage = (completedSteps.length / stepsData.length) * 100;

  return (
    <div className="w-full max-w-7xl mx-auto px-4 py-8">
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
            <span className={`px-4 py-1.5 rounded-full text-sm font-semibold ${
              playbook.difficulty === 'Beginner' ? 'bg-green-500/10 text-green-400 border border-green-500/20' : 
              playbook.difficulty === 'Intermediate' ? 'bg-yellow-500/10 text-yellow-400 border border-yellow-500/20' :
              'bg-red-500/10 text-red-400 border border-red-500/20'
            }`}>
              {playbook.difficulty || 'All Levels'}
            </span>
            <span className={`flex items-center gap-1.5 px-4 py-1.5 rounded-full text-sm font-semibold ${
              playbook.isOfficial 
                ? 'bg-blue-500/10 text-blue-400 border border-blue-500/20'
                : 'bg-gray-800 text-gray-400 border border-gray-700'
            }`}>
              {playbook.isOfficial ? <CheckCircle size={14} /> : <User size={14} />}
              {playbook.isOfficial ? 'Official Playbook' : 'Community Playbook'}
            </span>
          </div>
          <span className="flex items-center gap-2 text-gray-400 font-medium">
            <Clock size={18} />
            Est. 2-4 Hours
          </span>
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
              {stepsData.map((step, index) => {
                const isCompleted = completedSteps.includes(step.id);
                return (
                  <div key={step.id} className="flex items-start gap-3 relative pb-4">
                    {/* Vertical Line for timeline effect */}
                    {index !== stepsData.length - 1 && (
                      <div className={`absolute top-7 left-3 w-0.5 h-full -ml-px ${isCompleted ? 'bg-blue-500/50' : 'bg-gray-800'}`} />
                    )}
                    
                    <button 
                      onClick={() => toggleComplete(step.id)}
                      className="mt-1 relative z-10 focus:outline-none shrink-0"
                    >
                      {isCompleted ? (
                        <CheckCircle size={24} className="text-blue-500 bg-gray-900 rounded-full shadow-[0_0_10px_rgba(59,130,246,0.3)]" />
                      ) : (
                        <div className="w-6 h-6 rounded-full border-2 border-gray-600 bg-gray-900 flex items-center justify-center text-[10px] text-gray-500 hover:border-blue-400 transition-colors">
                          {step.id}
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
          </div>
        </div>

        {/* Right Main Content: Methodology Steps */}
        <div className="w-full lg:w-3/4 space-y-6">
          <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
            <Terminal className="text-blue-500" />
            Methodology Steps
          </h2>
          
          {stepsData.map((step) => {
            const isCompleted = completedSteps.includes(step.id);
            return (
              <motion.div 
                key={step.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: step.id * 0.1 }}
                className={`group flex gap-6 bg-gray-900/30 border ${isCompleted ? 'border-blue-500/30 bg-blue-900/10' : 'border-gray-800'} hover:border-blue-500/50 rounded-xl p-6 transition-all shadow-sm`}
              >
                <div className="flex flex-col items-center shrink-0">
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg border transition-colors ${
                    isCompleted 
                      ? 'bg-blue-500 text-white border-blue-400 shadow-[0_0_15px_rgba(59,130,246,0.5)]' 
                      : 'bg-blue-500/10 text-blue-400 border-blue-500/20 group-hover:bg-blue-500/20'
                  }`}>
                    {isCompleted ? <CheckCircle2 size={24} /> : step.id}
                  </div>
                </div>
                
                <div className="flex-1 pb-2">
                  <h3 className={`text-2xl font-bold mb-4 ${isCompleted ? 'text-blue-400' : 'text-white'}`}>
                    Phase {step.id}: {step.title}
                  </h3>
                  
                  <p className="text-gray-400 mb-6 leading-relaxed text-lg">
                    <strong className="text-gray-300">Goal:</strong> {step.goal}
                  </p>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                    {/* Tools Box */}
                    <div className="bg-gray-950/80 rounded-xl p-5 border border-gray-800">
                      <h4 className="text-sm font-semibold text-gray-300 mb-4 flex items-center gap-2">
                        <ShieldAlert size={16} className="text-yellow-500" />
                        Recommended Tools
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {step.tools.map(tool => (
                          <Link 
                            key={tool.id}
                            to={`/tools/${tool.id}`}
                            className="px-3 py-1.5 bg-gray-800/80 hover:bg-blue-500/20 hover:text-blue-400 hover:border-blue-500/50 text-gray-300 rounded-md text-sm border border-gray-700 transition-colors inline-block"
                          >
                            {tool.name}
                          </Link>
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
                        {step.expectedOutput.map((output, idx) => (
                          <li key={idx} className="text-gray-400 text-sm flex items-center gap-2">
                            <span className="text-green-500/70 text-xs">✓</span> {output}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                  
                  <button 
                    onClick={() => toggleComplete(step.id)}
                    className={`flex items-center gap-2 font-medium transition-colors border px-5 py-2.5 rounded-lg ${
                      isCompleted 
                        ? 'text-gray-400 border-gray-700 hover:text-white hover:border-gray-500' 
                        : 'text-blue-400 border-blue-500/30 hover:bg-blue-500/10 hover:border-blue-500/60'
                    }`}
                  >
                    <CheckCircle2 size={18} className={isCompleted ? 'text-gray-500' : ''} />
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

export default PlaybookCard;
