import { useState, useEffect } from 'react';
import { ArrowLeft, Save, Plus, Trash2, Lock, EyeOff, Eye } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { categories } from '../../constants/categories';
import { playbooksService } from '../../services/playbooks.service';
import { toolsService } from '../../services/tools.service';
import { useAuth } from '../../context/AuthContext';

const CreatePlaybook = () => {
    const { user } = useAuth();
    const navigate = useNavigate();
    const [pvt, setPvt] = useState(false);
    
    // Form state
    const [title, setTitle] = useState('');
    const [shortDescription, setShortDescription] = useState('');
    const [category, setCategory] = useState(categories[0]);
    const [steps, setSteps] = useState([{ id: 1, title: "", description: "", tools: [], customTools: "", outputs: "" }]);
    
    // Available tools for selection
    const [availableTools, setAvailableTools] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchTools = async () => {
            try {
                const tools = await toolsService.getTools();
                setAvailableTools(tools);
            } catch (err) {
                console.error("Failed to fetch tools", err);
            }
        };
        fetchTools();
    }, []);

    const addStep = () => {
        setSteps([...steps, { id: steps.length + 1, title: "", description: "", tools: [], customTools: "", outputs: "" }]);
    };

    const removeStep = (id) => {
        if (steps.length > 1) {
            setSteps(steps.filter(s => s.id !== id).map((s, idx) => ({ ...s, id: idx + 1 })));
        }
    };

    const handleStepChange = (id, field, value) => {
        setSteps(steps.map(step => 
            step.id === id ? { ...step, [field]: value } : step
        ));
    };

    const handleToolToggle = (stepId, toolId) => {
        setSteps(steps.map(step => {
            if (step.id === stepId) {
                const currentTools = step.tools;
                const newTools = currentTools.includes(toolId) 
                    ? currentTools.filter(t => t !== toolId)
                    : [...currentTools, toolId];
                return { ...step, tools: newTools };
            }
            return step;
        }));
    };

    const handleSubmit = async () => {
        setLoading(true);
        setError('');
        
        try {
            // Collect all unique recommended tools across steps for the top-level playbook recommendedTools
            const allRecommendedTools = [...new Set(steps.flatMap(s => s.tools))];
            const allCustomTools = [...new Set(steps.flatMap(s => s.customTools ? s.customTools.split(',').map(t => t.trim()).filter(t => t) : []))];

            const payload = {
                title,
                shortDescription,
                category,
                // Optional fields
                description: shortDescription,
                estimatedTime: `${steps.length * 15} mins`, // simple estimation
                recommendedTools: allRecommendedTools,
                customTools: allCustomTools,
                steps: steps.map((s, idx) => ({
                    stepNumber: idx + 1,
                    title: s.title,
                    description: s.description.split('\n').filter(d => d.trim()),
                    expectedOutput: s.outputs.split(',').map(o => o.trim()).filter(o => o),
                    recommendedTools: s.tools,
                    customTools: s.customTools ? s.customTools.split(',').map(t => t.trim()).filter(t => t) : []
                }))
            };

            const createdPlaybook = await playbooksService.createPlaybook(payload);
            navigate(`/playbooks/${createdPlaybook.slug}`);
        } catch (err) {
            console.error("Failed to create playbook", err);
            setError(err.response?.data?.message || 'Failed to create playbook');
        } finally {
            setLoading(false);
        }
    };

    if (!user) {
        return (
            <div className="w-full max-w-4xl mx-auto px-4 py-16 flex flex-col items-center justify-center min-h-[60vh]">
                <div className="bg-gray-900/50 border border-gray-800 p-8 rounded-2xl text-center max-w-md w-full shadow-lg">
                    <div className="w-16 h-16 bg-purple-500/10 text-purple-500 rounded-full flex items-center justify-center mx-auto mb-6">
                        <Lock size={32} />
                    </div>
                    <h2 className="text-2xl font-bold text-white mb-3">Authentication Required</h2>
                    <p className="text-gray-400 mb-8 leading-relaxed">
                        You must be logged in to create and share your custom methodologies with the ShareHack community.
                    </p>
                    <button onClick={() => navigate('/auth/login')} className="w-full bg-purple-600 hover:bg-purple-500 text-white font-semibold py-3 px-6 rounded-lg transition-colors">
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
            <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-gray-400 hover:text-purple-400 transition-colors mb-8 font-medium">
                <ArrowLeft size={20} /> <span>Back to Strategies</span>
            </button>

            <div className="mb-8 border-b border-gray-800 pb-6 flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-bold text-white mb-2">Create New Playbook</h1>
                    <p className="text-gray-400">Design your own step-by-step methodology playbook.</p>
                </div>
                <div className="flex items-center gap-2">
                    <button onClick={() => setPvt(!pvt)} className={`text-white px-6 py-2.5 rounded-lg flex items-center gap-2 font-medium transition-all shadow-[0_0_15px_rgba(147,51,234,0.3)] ${!pvt ? 'bg-purple-600 hover:bg-purple-500' : 'bg-gray-600 hover:bg-gray-500'}`}>
                        {pvt ? <EyeOff size={18} /> : <Eye size={18} />}
                        {pvt ? "Private" : "Public"}
                    </button>
                    <button onClick={handleSubmit} disabled={loading} className="bg-purple-600 hover:bg-purple-500 disabled:opacity-50 text-white px-6 py-2.5 rounded-lg flex items-center gap-2 font-medium transition-all shadow-[0_0_15px_rgba(147,51,234,0.3)]">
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
                {/* Basic Details */}
                <div className="bg-gray-900/50 border border-gray-800 p-6 rounded-xl">
                    <h2 className="text-xl font-bold text-white mb-4">Basic Details</h2>
                    <div className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-400 mb-1">Playbook Name</label>
                            <input value={title} onChange={(e) => setTitle(e.target.value)} type="text" className="w-full bg-gray-950 border border-gray-700 focus:border-purple-500 rounded-lg py-2 px-4 text-white outline-none" placeholder="e.g. Bug Bounty" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-400 mb-1">Short Description</label>
                            <textarea value={shortDescription} onChange={(e) => setShortDescription(e.target.value)} className="w-full bg-gray-950 border border-gray-700 focus:border-purple-500 rounded-lg py-2 px-4 text-white outline-none h-24 resize-none" placeholder="Brief summary of what this playbook achieves..."></textarea>
                        </div>
                        <div>
                            <div>
                                <label className="block text-sm font-medium text-gray-400 mb-1">Category</label>
                                <select value={category} onChange={(e) => setCategory(e.target.value)} className="w-full bg-gray-950 border border-gray-700 focus:border-purple-500 rounded-lg py-2 px-4 text-white outline-none">
                                    {categories.map(c => <option key={c} value={c}>{c}</option>)}
                                </select>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Steps */}
                <div className="bg-gray-900/50 border border-gray-800 p-6 rounded-xl">
                    <div className="flex justify-between items-center mb-6">
                        <h2 className="text-xl font-bold text-white">Methodology Steps <span className='text-gray-500'>{steps.length > 1 ? steps.length : ""}</span> </h2>
                        <button onClick={addStep} className="text-purple-400 hover:text-purple-300 text-sm font-medium flex items-center gap-1">
                            <Plus size={16} /> Add Step
                        </button>
                    </div>

                    <div className="space-y-6">
                        {steps.map((step) => (
                            <div key={step.id} className="bg-gray-950 border border-gray-800 p-5 rounded-lg relative">
                                {steps.length > 1 && (
                                    <button onClick={() => removeStep(step.id)} className="absolute top-4 right-4 text-gray-500 hover:text-red-400 transition-colors">
                                        <Trash2 size={16} />
                                    </button>
                                )}
                                <div className="flex items-center gap-3 mb-4">
                                    <div className="w-8 h-8 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-400 flex items-center justify-center font-bold text-sm shrink-0">
                                        {step.id}
                                    </div>
                                    <input value={step.title} onChange={(e) => handleStepChange(step.id, 'title', e.target.value)} type="text" className="flex-1 bg-transparent border-b border-gray-700 focus:border-purple-500 py-1 text-white outline-none font-medium" placeholder="Step Title (e.g. Initial Recon)" />
                                </div>

                                <div className="space-y-4 ml-11">
                                    <div>
                                        <label className="block text-xs font-medium text-gray-500 mb-1">Description (Bullet points, separate by new lines)</label>
                                        <textarea value={step.description} onChange={(e) => handleStepChange(step.id, 'description', e.target.value)} className="w-full bg-gray-900 border border-gray-800 focus:border-purple-500 rounded py-2 px-3 text-sm text-gray-300 outline-none min-h-20" placeholder="Explain this step...&#10;Run nmap...&#10;Check results..."></textarea>
                                    </div>
                                    
                                    <div>
                                        <label className="block text-xs font-medium text-gray-500 mb-1">Recommended Tools</label>
                                        <div className="bg-gray-900 border border-gray-800 rounded p-3 max-h-40 overflow-y-auto flex flex-wrap gap-2 mb-3">
                                            {availableTools.length === 0 ? (
                                                <span className="text-gray-500 text-sm">No tools available</span>
                                            ) : (
                                                availableTools.map(tool => (
                                                    <label key={tool._id} className="flex items-center gap-2 text-sm text-gray-300 cursor-pointer hover:text-white bg-gray-800 px-2 py-1 rounded">
                                                        <input 
                                                            type="checkbox" 
                                                            checked={step.tools.includes(tool._id)}
                                                            onChange={() => handleToolToggle(step.id, tool._id)}
                                                            className="accent-purple-500"
                                                        />
                                                        {tool.name}
                                                    </label>
                                                ))
                                            )}
                                        </div>
                                        <label className="block text-xs font-medium text-gray-500 mb-1">Other Tools (comma separated, if not in list)</label>
                                        <input value={step.customTools} onChange={(e) => handleStepChange(step.id, 'customTools', e.target.value)} type="text" className="w-full bg-gray-900 border border-gray-800 focus:border-purple-500 rounded py-1.5 px-3 text-sm text-gray-300 outline-none" placeholder="e.g. wfuzz, my-custom-script" />
                                    </div>

                                    <div>
                                        <label className="block text-xs font-medium text-gray-500 mb-1">Expected Outputs (comma separated)</label>
                                        <input value={step.outputs} onChange={(e) => handleStepChange(step.id, 'outputs', e.target.value)} type="text" className="w-full bg-gray-900 border border-gray-800 focus:border-purple-500 rounded py-1.5 px-3 text-sm text-gray-300 outline-none" placeholder="e.g. Open Ports, Hidden Endpoints" />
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

export default CreatePlaybook;
