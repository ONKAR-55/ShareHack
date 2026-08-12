import { useState } from 'react';
import { ArrowLeft, Save, Lock, Eye, EyeOff, Plus, Trash2, ChevronDown, ChevronUp } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { categories } from '../../constants/categories';
import { toolsService } from '../../services/tools.service';
import { useAuth } from '../../context/AuthContext';

const CreateTool = () => {
    const { user } = useAuth();
    const navigate = useNavigate();
    const [pvt, setPvt] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [isInstallExpanded, setIsInstallExpanded] = useState(false);

    // Form state
    const [name, setName] = useState('');
    const [shortDescription, setShortDescription] = useState('');
    const [category, setCategory] = useState(categories[0]);
    const [url, setUrl] = useState('');
    const [linuxInstructions, setLinuxInstructions] = useState('');
    const [linuxVerificationCommand, setLinuxVerificationCommand] = useState('');
    const [windowsInstructions, setWindowsInstructions] = useState('');
    const [windowsVerificationCommand, setWindowsVerificationCommand] = useState('');
    const [macInstructions, setMacInstructions] = useState('');
    const [macVerificationCommand, setMacVerificationCommand] = useState('');
    const [prerequisites, setPrerequisites] = useState('');

    // Commands state (at least one is required by backend)
    const [commands, setCommands] = useState([{ id: 1, title: '', command: '', output: '' }]);

    // Common errors state
    const [commonErrors, setCommonErrors] = useState([{ id: 1, error: '', solution: '' }]);

    const addCommand = () => {
        setCommands([...commands, { id: commands.length + 1, title: '', command: '', output: '' }]);
    };

    const removeCommand = (id) => {
        if (commands.length > 1) {
            setCommands(commands.filter(c => c.id !== id).map((c, idx) => ({ ...c, id: idx + 1 })));
        }
    };

    const handleCommandChange = (id, field, value) => {
        setCommands(commands.map(cmd =>
            cmd.id === id ? { ...cmd, [field]: value } : cmd
        ));
    };

    const addError = () => {
        setCommonErrors([...commonErrors, { id: commonErrors.length + 1, error: '', solution: '' }]);
    };

    const removeError = (id) => {
        if (commonErrors.length > 1) {
            setCommonErrors(commonErrors.filter(e => e.id !== id).map((e, idx) => ({ ...e, id: idx + 1 })));
        }
    };

    const handleCommonErrorChange = (id, field, value) => {
        setCommonErrors(commonErrors.map(err =>
            err.id === id ? { ...err, [field]: value } : err
        ));
    };

    const handleSubmit = async () => {
        setLoading(true);
        setError('');

        try {
            const payload = {
                name,
                shortDescription,
                category,
                officialWebsite: url,
                prerequisites: prerequisites.split(',').map(p => p.trim()).filter(p => p),
                installation: {
                    linux: {
                        title: 'Linux Installation',
                        steps: linuxInstructions ? [linuxInstructions] : [],
                        verificationCommand: linuxVerificationCommand || ""
                    },
                    windows: {
                        title: 'Windows Installation',
                        steps: windowsInstructions ? [windowsInstructions] : [],
                        verificationCommand: windowsVerificationCommand || ""
                    },
                    macOS: {
                        title: 'macOS Installation',
                        steps: macInstructions ? [macInstructions] : [],
                        verificationCommand: macVerificationCommand || ""
                    }
                },
                commands: commands.map(c => ({
                    title: c.title || 'Basic Usage',
                    command: c.command,
                    expectedOutput: c.output || 'No output available'
                })),
                commonErrors: commonErrors.map(e => ({
                    error: e.error || 'No error provided',
                    cause: e.cause || 'No cause available',
                    solution: e.solution || 'No solution available'
                }))
            };

            const createdTool = await toolsService.createTool(payload);
            navigate(`/tools/${createdTool.slug}`);
        } catch (err) {
            console.error("Failed to create tool", err);
            setError(err.response?.data?.message || 'Failed to create tool');
        } finally {
            setLoading(false);
        }
    };

    if (!user) {
        return (
            <div className="w-full max-w-4xl mx-auto px-4 py-16 flex flex-col items-center justify-center min-h-[60vh]">
                <div className="bg-gray-900/50 border border-gray-800 p-8 rounded-2xl text-center max-w-md w-full shadow-lg">
                    <div className="w-16 h-16 bg-red-500/10 text-red-500 rounded-full flex items-center justify-center mx-auto mb-6">
                        <Lock size={32} />
                    </div>
                    <h2 className="text-2xl font-bold text-white mb-3">Authentication Required</h2>
                    <p className="text-gray-400 mb-8 leading-relaxed">
                        You must be logged in to add a custom tool to your ShareHack methodology portfolio.
                    </p>
                    <button onClick={() => navigate('/auth/login')} className="w-full bg-red-600 hover:bg-red-500 text-white font-semibold py-3 px-6 rounded-lg transition-colors">
                        Enter the Community
                    </button>
                    <button onClick={() => navigate(-1)} className="w-full mt-4 text-gray-500 hover:text-white transition-colors">
                        Go Back
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="w-full max-w-4xl mx-auto px-4 py-8 bg-gray-900/50 border border-gray-800 rounded-2xl backdrop-blur-sm shadow-lg">
            <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-gray-400 hover:text-red-400 transition-colors mb-8 font-medium">
                <ArrowLeft size={20} /> <span>Back to Strategies</span>
            </button>

            <div className="mb-8 border-b border-gray-800 pb-6 flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-bold text-white mb-2">Add Custom Tool</h1>
                    <p className="text-gray-400">Showcase your tool or script.</p>
                </div>
                <div className="flex items-center gap-2">
                    <button onClick={() => setPvt(!pvt)} className={`text-white px-6 py-2.5 rounded-lg flex items-center gap-2 font-medium transition-all shadow-[0_0_15px_rgba(239,68,68,0.3)] ${!pvt ? 'bg-red-600 hover:bg-red-500' : 'bg-gray-600 hover:bg-gray-500'}`}>
                        {pvt ? <EyeOff size={18} /> : <Eye size={18} />}
                        {pvt ? "Private" : "Public"}
                    </button>
                    <button onClick={handleSubmit} disabled={loading} className="bg-red-600 hover:bg-red-500 disabled:opacity-50 text-white px-6 py-2.5 rounded-lg flex items-center gap-2 font-medium transition-all shadow-[0_0_15px_rgba(239,68,68,0.3)]">
                        <Save size={18} /> {loading ? 'Publishing...' : 'Publish'}
                    </button>
                </div>
            </div>

            {error && (
                <div className="bg-red-500/10 border border-red-500/30 text-red-400 p-4 rounded-lg mb-8">
                    {error}
                </div>
            )}

            <div className="space-y-8">
                <div className="bg-gray-900/50 border border-gray-800 p-6 rounded-xl">
                    <h2 className="text-xl font-bold text-white mb-4">Basic Details</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="md:col-span-2">
                            <label className="block text-sm font-medium text-gray-400 mb-1">Tool Name</label>
                            <input value={name} onChange={e => setName(e.target.value)} type="text" className="w-full bg-gray-950 border border-gray-700 focus:border-red-500 rounded-lg py-2 px-4 text-white outline-none" placeholder="e.g. Custom Fuzzer script" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-400 mb-1">Short Description</label>
                            <textarea value={shortDescription} onChange={e => setShortDescription(e.target.value)} className="w-full bg-gray-950 border border-gray-700 focus:border-red-500 rounded-lg py-2 px-4 text-white outline-none h-20 resize-none" placeholder="What does this tool do?"></textarea>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-400 mb-1">Category</label>
                            <select value={category} onChange={e => setCategory(e.target.value)} className="w-full bg-gray-950 border border-gray-700 focus:border-red-500 rounded-lg py-2 px-4 text-white outline-none">
                                {categories.map(c => <option key={c} value={c}>{c}</option>)}
                            </select>
                        </div>
                        <div className="md:col-span-2">
                            <label className="block text-sm font-medium text-gray-400 mb-1">Official Website / Repo URL</label>
                            <input value={url} onChange={e => setUrl(e.target.value)} type="url" className="w-full bg-gray-950 border border-gray-700 focus:border-red-500 rounded-lg py-2 px-4 text-white outline-none" placeholder="https://github.com/..." />
                        </div>
                    </div>
                </div>

                <div className="bg-gray-900/50 border border-gray-800 rounded-xl p-6">
                    <div 
                      className="flex items-center justify-between cursor-pointer group"
                      onClick={() => setIsInstallExpanded(!isInstallExpanded)}
                    >
                        <h2 className="text-xl font-bold text-white">Installation & Setup</h2>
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
                                <div className="space-y-4 pt-4 border-t border-gray-800">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-200 mb-1">Linux Instructions</label>
                                        <input value={linuxInstructions} onChange={e => setLinuxInstructions(e.target.value)} type="text" className="w-full bg-gray-950 border border-gray-700 focus:border-red-500 rounded-lg py-2 px-4 font-mono text-sm text-green-400 outline-none" placeholder="git clone ..." />
                                        <label htmlFor="linuxVerificationCommand" className="block text-sm font-medium text-gray-400 mb-1">Verification</label>
                                        <input value={linuxVerificationCommand} onChange={e => setLinuxVerificationCommand(e.target.value)} type="text" className="w-full bg-gray-950 border border-gray-700 focus:border-red-500 rounded-lg py-2 px-4 font-mono text-sm text-white outline-none" placeholder="--version" />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-200 mb-1">Windows Instructions</label>
                                        <input value={windowsInstructions} onChange={e => setWindowsInstructions(e.target.value)} type="text" className="w-full bg-gray-950 border border-gray-700 focus:border-red-500 rounded-lg py-2 px-4 font-mono text-sm text-green-400 outline-none" placeholder="npm install -g ..." />
                                        <label htmlFor="windowsVerificationCommand" className="block text-sm font-medium text-gray-400 mb-1">Verification</label>
                                        <input value={windowsVerificationCommand} onChange={e => setWindowsVerificationCommand(e.target.value)} type="text" className="w-full bg-gray-950 border border-gray-700 focus:border-red-500 rounded-lg py-2 px-4 font-mono text-sm text-white outline-none" placeholder="Checking in program files" />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-200 mb-1">macOS Instructions</label>
                                        <input value={macInstructions} onChange={e => setMacInstructions(e.target.value)} type="text" className="w-full bg-gray-950 border border-gray-700 focus:border-red-500 rounded-lg py-2 px-4 font-mono text-sm text-green-400 outline-none" placeholder="brew install ..." />
                                        <label htmlFor="macVerificationCommand" className="block text-sm font-medium text-gray-400 mb-1">Verification</label>
                                        <input value={macVerificationCommand} onChange={e => setMacVerificationCommand(e.target.value)} type="text" className="w-full bg-gray-950 border border-gray-700 focus:border-red-500 rounded-lg py-2 px-4 font-mono text-sm text-white outline-none" placeholder="--version" />
                                    </div>
                                    <div className="pt-2">
                                        <label className="block text-sm font-medium text-gray-200 mb-1">Prerequisites (comma separated)</label>
                                        <input value={prerequisites} onChange={e => setPrerequisites(e.target.value)} type="text" className="w-full bg-gray-950 border border-gray-700 focus:border-red-500 rounded-lg py-2 px-4 text-white outline-none" placeholder="e.g. Python 3, pip" />
                                    </div>
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>

                {/* Commands */}
                <div className="bg-gray-900/50 border border-gray-800 p-6 rounded-xl">
                    <div className="flex justify-between items-center mb-6">
                        <h2 className="text-xl font-bold text-white">Commands <span className='text-gray-500'>{commands.length > 1 ? commands.length : ""}</span></h2>
                        <button onClick={addCommand} className="text-red-400 hover:text-red-300 text-sm font-medium flex items-center gap-1">
                            <Plus size={16} /> Add Command
                        </button>
                    </div>

                    <div className="space-y-4">
                        {commands.map(cmd => (
                            <div key={cmd.id} className="bg-gray-950 border border-gray-800 p-4 rounded-lg relative flex gap-4">
                                {commands.length > 1 && (
                                    <button onClick={() => removeCommand(cmd.id)} className="absolute top-4 right-4 text-gray-500 hover:text-red-400 transition-colors">
                                        <Trash2 size={16} />
                                    </button>
                                )}
                                <div className="flex-1 space-y-3">
                                    <div>
                                        <label className="block text-xs font-medium text-gray-300 mb-1">Command Title</label>
                                        <input value={cmd.title} onChange={e => handleCommandChange(cmd.id, 'title', e.target.value)} type="text" className="w-full bg-gray-900 border border-gray-800 focus:border-red-500 rounded py-1.5 px-3 text-sm text-gray-300 outline-none" placeholder="e.g. Basic Scan" />
                                    </div>
                                    <div>
                                        <label className="block text-xs font-medium text-gray-300 mb-1">Execution Command</label>
                                        <input value={cmd.command} onChange={e => handleCommandChange(cmd.id, 'command', e.target.value)} type="text" className="w-full bg-gray-900 border border-gray-800 focus:border-red-500 rounded py-1.5 px-3 font-mono text-sm text-green-400 outline-none" placeholder="e.g. nmap -sV target.com" />
                                    </div>
                                    <div>
                                        <label className="block text-xs font-medium text-gray-300 mb-1">Expected Output</label>
                                        <input value={cmd.output} onChange={e => handleCommandChange(cmd.id, 'output', e.target.value)} type="text" className="w-full bg-gray-900 border border-gray-800 focus:border-red-500 rounded py-1.5 px-3 font-mono text-sm text-gray-300 outline-none" placeholder="e.g. Open ports" />
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Common errors */}
                <div className="bg-gray-900/50 border border-gray-800 p-6 rounded-xl">
                    <div className="flex justify-between items-center mb-6">
                        <h2 className="text-xl font-bold text-white">Common Errors <span className='text-gray-500'>{commonErrors.length > 1 ? commonErrors.length : ""}</span></h2>
                        <button onClick={addError} className="text-red-400 hover:text-red-300 text-sm font-medium flex items-center gap-1">
                            <Plus size={16} /> Add Common Errors & Solutions
                        </button>
                    </div>
                    <div className="space-y-4">
                        {commonErrors.map(err => (
                            <div key={err.id} className="bg-gray-950 border border-gray-800 p-4 rounded-lg relative group">
                                {commonErrors.length > 1 && (
                                    <button onClick={() => removeError(err.id)} className="absolute top-3 right-3 text-gray-600 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity">
                                        <Trash2 size={16} />
                                    </button>
                                )}
                                <div className="grid grid-cols-1 gap-4">
                                    <div>
                                        <label className="block text-xs font-medium text-gray-300 mb-1">Error</label>
                                        <input value={err.error} onChange={e => handleCommonErrorChange(err.id, 'error', e.target.value)} type="text" className="w-full bg-gray-900 border border-gray-800 focus:border-red-500 rounded py-1.5 px-3 text-sm text-gray-300 outline-none" placeholder="e.g. Permission denied" />
                                    </div>
                                    <div>
                                        <label className="block text-xs font-medium text-gray-300 mb-1">Cause</label>
                                        <input value={err.cause} onChange={e => handleCommonErrorChange(err.id, 'cause', e.target.value)} type="text" className="w-full bg-gray-900 border border-gray-800 focus:border-red-500 rounded py-1.5 px-3 text-sm text-gray-300 outline-none" placeholder="e.g. Lack of privileges" />
                                    </div>
                                    <div>
                                        <label className="block text-xs font-medium text-gray-300 mb-1">Solution</label>
                                        <input value={err.solution} onChange={e => handleCommonErrorChange(err.id, 'solution', e.target.value)} type="text" className="w-full bg-gray-900 border border-gray-800 focus:border-red-500 rounded py-1.5 px-3 text-sm text-gray-300 outline-none" placeholder="e.g. Use sudo" />
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CreateTool;
