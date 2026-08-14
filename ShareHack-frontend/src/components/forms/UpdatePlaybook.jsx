import { useState, useEffect } from 'react';
import { ArrowLeft, Save, Plus, Lock, EyeOff, Eye, AlertCircle, Terminal, Trash2 } from 'lucide-react';
import { useNavigate, useParams } from 'react-router-dom';
import { playbooksService } from '../../services/playbooks.service';
import { toolsService } from '../../services/tools.service';
import { useAuth } from '../../context/AuthContext';

const UpdatePlaybook = () => {
    const { slug } = useParams();
    const { user } = useAuth();
    const navigate = useNavigate();

    // Data Loading & Access States
    const [pageLoading, setPageLoading] = useState(true);
    const [isAuthorized, setIsAuthorized] = useState(true);
    const [playbookId, setPlaybookId] = useState('');

    // Snapshot of loaded data to compare for changes (isDirty)
    const [initialState, setInitialState] = useState(null);

    // Form State
    const [isPublic, setIsPublic] = useState(true);
    const [title, setTitle] = useState('');
    const [shortDescription, setShortDescription] = useState('');
    const [category, setCategory] = useState('');
    const [steps, setSteps] = useState([]);

    // Available Tools & Request Handling
    const [availableTools, setAvailableTools] = useState([]);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchInitialData = async () => {
            try {
                setPageLoading(true);

                const [toolsData, playbookData] = await Promise.all([
                    toolsService.getTools(),
                    playbooksService.getPlaybookBySlug(slug)
                ]);

                setAvailableTools(toolsData || []);

                // Authorization Check
                const creatorId = typeof playbookData.createdBy === 'object'
                    ? playbookData.createdBy?._id?.toString()
                    : playbookData.createdBy?.toString();

                const currentUserId = user?._id?.toString();
                const isAdmin = user?.role?.toLowerCase() === 'admin';

                if (!user || (creatorId !== currentUserId && !isAdmin)) {
                    setIsAuthorized(false);
                    return;
                }

                // Pre-fill form state
                setPlaybookId(playbookData._id);
                setTitle(playbookData.title || '');
                setShortDescription(playbookData.shortDescription || playbookData.description || '');
                setCategory(playbookData.category || '');
                
                // Determine visibility (handle both isPublic and legacy isPrivate/pvt)
                const publicStatus = playbookData.isPublic !== undefined 
                    ? playbookData.isPublic 
                    : !playbookData.isPrivate;
                setIsPublic(publicStatus);

                // Format steps
                const formattedSteps = (playbookData.steps || []).map((step, idx) => ({
                    id: idx + 1,
                    title: step.title || '',
                    description: Array.isArray(step.description) ? step.description.join('\n') : (step.description || ''),
                    tools: (step.recommendedTools || step.tools || []).map(t => typeof t === 'object' ? t._id : t),
                    customTools: Array.isArray(step.customTools) ? step.customTools.join(', ') : (step.customTools || ''),
                    outputs: Array.isArray(step.expectedOutput) ? step.expectedOutput.join(', ') : (step.expectedOutput || '')
                }));
                
                setSteps(formattedSteps);

                // Save initial snapshot for change detection
                setInitialState(JSON.stringify({
                    title: playbookData.title || '',
                    shortDescription: playbookData.shortDescription || playbookData.description || '',
                    isPublic: publicStatus,
                    steps: formattedSteps
                }));

            } catch (err) {
                console.error("Failed to load playbook details", err);
                setError(err.response?.data?.message || 'Failed to fetch playbook details');
            } finally {
                setPageLoading(false);
            }
        };

        if (slug && user) {
            fetchInitialData();
        } else if (!user) {
            setPageLoading(false);
            setIsAuthorized(false);
        }
    }, [slug, user]);

    // Calculate if form has unsaved changes
    const currentFormState = JSON.stringify({ title, shortDescription, isPublic, steps });
    const isDirty = initialState !== null && currentFormState !== initialState;

    // Step Management
    const addStep = () => {
        setSteps(prev => [
            ...prev, 
            { id: prev.length + 1, title: "", description: "", tools: [], customTools: "", outputs: "" }
        ]);
    };

    const removeStep = (stepId) => {
        if (steps.length > 1) {
            setSteps(prev => 
                prev.filter(s => s.id !== stepId).map((s, idx) => ({ ...s, id: idx + 1 }))
            );
        }
    };

    const handleStepChange = (stepId, field, value) => {
        setSteps(prev => prev.map(step =>
            step.id === stepId ? { ...step, [field]: value } : step
        ));
    };

    const handleToolToggle = (stepId, toolId) => {
        setSteps(prev => prev.map(step => {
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

    // Submission Handler
    const handleSubmit = async () => {
        setSaving(true);
        setError('');

        try {
            const allRecommendedTools = [...new Set(steps.flatMap(s => s.tools))];
            const allCustomTools = [...new Set(steps.flatMap(s => s.customTools ? s.customTools.split(',').map(t => t.trim()).filter(Boolean) : []))];

            const payload = {
                title,
                shortDescription,
                isPublic, // Matches updated backend schema
                estimatedTime: `${steps.length * 15} mins`,
                recommendedTools: allRecommendedTools,
                customTools: allCustomTools,
                steps: steps.map((s, idx) => ({
                    stepNumber: idx + 1,
                    title: s.title,
                    description: s.description.split('\n').filter(d => d.trim()),
                    expectedOutput: s.outputs.split(',').map(o => o.trim()).filter(Boolean),
                    recommendedTools: s.tools,
                    customTools: s.customTools ? s.customTools.split(',').map(t => t.trim()).filter(Boolean) : []
                }))
            };

            const updatedPlaybook = await playbooksService.updatePlaybook(playbookId, payload);

            // Invalidate cache
            sessionStorage.removeItem(`sharehack_playbook_${slug}`);

            if (updatedPlaybook?.slug) {
                navigate(`/playbooks/${updatedPlaybook.slug}`);
            } else {
                navigate(`/playbooks/${slug}`);
            }
        } catch (err) {
            console.error("Failed to update playbook", err);
            setError(err.response?.data?.message || 'Failed to update playbook');
        } finally {
            setSaving(false);
        }
    };

    if (pageLoading) {
        return (
            <div className="w-full max-w-4xl mx-auto px-4 py-16 text-center text-gray-400">
                <div className="animate-pulse flex flex-col items-center gap-3">
                    <div className="w-12 h-12 bg-gray-800 rounded-full mb-2"></div>
                    <p className="text-lg">Loading Playbook details...</p>
                </div>
            </div>
        );
    }

    if (!user || !isAuthorized) {
        return (
            <div className="w-full max-w-4xl mx-auto px-4 py-16 flex flex-col items-center justify-center min-h-[60vh]">
                <div className="bg-gray-900/50 border border-gray-800 p-8 rounded-2xl text-center max-w-md w-full shadow-lg">
                    <div className="w-16 h-16 bg-red-500/10 text-red-500 rounded-full flex items-center justify-center mx-auto mb-6">
                        <Lock size={32} />
                    </div>
                    <h2 className="text-2xl font-bold text-white mb-3">Access Denied</h2>
                    <p className="text-gray-400 mb-8 leading-relaxed">
                        {!user
                            ? "You must be logged in to modify playbooks."
                            : "You do not have permission to edit this playbook because you are not the creator."}
                    </p>
                    <button
                        onClick={() => navigate(user ? '/workspace' : '/auth/login')}
                        className="w-full bg-purple-600 hover:bg-purple-500 text-white font-semibold py-3 px-6 rounded-lg transition-colors"
                    >
                        {user ? 'Go to Workspace' : 'Enter the Community'}
                    </button>
                    <button onClick={() => navigate(-1)} className="w-full mt-4 text-gray-500 hover:text-white transition-colors">
                        Go Back
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="w-full max-w-7xl mx-auto px-4 py-8 bg-gray-900/50 border border-gray-800 rounded-2xl backdrop-blur-sm shadow-lg">
            <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-gray-400 hover:text-purple-400 transition-colors mb-8 font-medium">
                <ArrowLeft size={20} /> <span>Back</span>
            </button>

            <div className="mb-8 border-b border-gray-800 pb-6 flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-bold text-white mb-2">Edit Playbook</h1>
                    <p className="text-gray-400">Modify your methodology steps and details.</p>
                </div>
                <div className="flex items-center gap-3">
                    <button 
                        type="button"
                        onClick={() => setIsPublic(!isPublic)} 
                        className={`text-white px-5 py-2.5 rounded-lg flex items-center gap-2 font-medium transition-all ${isPublic ? 'bg-purple-600 hover:bg-purple-500' : 'bg-gray-700 hover:bg-gray-600'}`}
                    >
                        {isPublic ? <Eye size={18} /> : <EyeOff size={18} />}
                        {isPublic ? "Public" : "Private"}
                    </button>
                    
                    {/* Fixed disabled prop: Enabled only when form is dirty AND not saving */}
                    <button 
                        type="button"
                        onClick={handleSubmit} 
                        disabled={!isDirty || saving} 
                        className="bg-purple-600 hover:bg-purple-500 disabled:opacity-40 disabled:cursor-not-allowed text-white px-6 py-2.5 rounded-lg flex items-center gap-2 font-medium transition-all shadow-[0_0_15px_rgba(147,51,234,0.3)]"
                    >
                        <Save size={18} /> {saving ? 'Saving...' : 'Save Changes'}
                    </button>
                </div>
            </div>

            {error && (
                <div className="bg-red-500/10 border border-red-500/30 text-red-400 p-4 rounded-lg mb-8 flex items-center gap-2">
                    <AlertCircle size={20} />
                    <span>{error}</span>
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
                            <textarea value={shortDescription} onChange={(e) => setShortDescription(e.target.value)} className="w-full bg-gray-950 border border-gray-700 focus:border-purple-500 rounded-lg py-2 px-4 text-white outline-none h-24 resize-none" placeholder="Summary of what this playbook achieves..."></textarea>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-400 mb-1">Category (Locked)</label>
                            <div className="w-full bg-gray-950/60 border border-gray-800 rounded-lg py-2.5 px-4 text-gray-400 font-medium cursor-not-allowed flex items-center justify-between">
                                <span>{category}</span>
                                <Lock size={16} className="text-gray-500" />
                            </div>
                        </div>
                    </div>
                </div>

                {/* Steps */}
                <div>
                    <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                        <Terminal className="text-blue-500" />
                        Methodology Steps
                    </h2>

                    <div className="bg-gray-900/50 border border-gray-800 p-6 rounded-xl">
                        <div className="flex justify-between items-center mb-6">
                            <h2 className="text-xl font-bold text-white">
                                Steps <span className='text-gray-500 text-sm ml-2'>({steps.length})</span> 
                            </h2>
                            <button onClick={addStep} className="text-purple-400 hover:text-purple-300 text-sm font-medium flex items-center gap-1">
                                <Plus size={16} /> Add Step
                            </button>
                        </div>

                        <div className="space-y-6">
                            {steps.map((step) => (
                                <div key={step.id} className="bg-gray-950 border border-gray-800 p-5 rounded-lg relative">
                                    {steps.length > 1 && (
                                        <button onClick={() => removeStep(step.id)} className="absolute top-4 right-4 text-gray-500 hover:text-red-400 transition-colors" title="Delete Step">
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
                                            <label className="block text-xs font-medium text-gray-500 mb-1">Other Tools (comma separated)</label>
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
        </div>
    );
};

export default UpdatePlaybook;