import { useState } from 'react';
import { ArrowLeft, Save, Plus, Trash2, Lock, EyeOff, Eye } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { categories } from '../../data/mock/Categories';

// SIMULATED AUTHENTICATION STATE
const isAuthenticated = true;

const CreatePlaybook = () => {
    const [pvt, setPvt] = useState(false);
    const navigate = useNavigate();
    const [steps, setSteps] = useState([{ id: 1, title: "", goal: "", tools: "", outputs: "" }]);

    const addStep = () => {
        setSteps([...steps, { id: steps.length + 1, title: "", goal: "", tools: "", outputs: "" }]);
    };

    const removeStep = (id) => {
        if (steps.length > 1) {
            setSteps(steps.filter(s => s.id !== id).map((s, idx) => ({ ...s, id: idx + 1 })));
        }
    };

    if (!isAuthenticated) {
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
                    <button className="w-full bg-purple-600 hover:bg-purple-500 text-white font-semibold py-3 px-6 rounded-lg transition-colors">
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
        <div className="w-full max-w-4xl mx-auto px-4 py-8">
            <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-gray-400 hover:text-purple-400 transition-colors mb-8 font-medium">
                <ArrowLeft size={20} /> <span>Back to Strategies</span>
            </button>

            <div className="mb-8 border-b border-gray-800 pb-6 flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-bold text-white mb-2">Create New Strategy</h1>
                    <p className="text-gray-400">Design your own step-by-step methodology playbook.</p>
                </div>
                <div className="flex items-center gap-2">
                    <button onClick={() => setPvt(!pvt)} className={` ${!pvt ? 'bg-purple-600 hover:bg-purple-500' : 'bg-gray-600 hover:bg-gray-500'} text-white px-6 py-2.5 rounded-lg flex items-center gap-2 font-medium transition-all shadow-[0_0_15px_rgba(147,51,234,0.3)] ${!pvt ? 'bg-purple-600 hover:bg-purple-500' : 'bg-gray-600 hover:bg-gray-500'}`}>
                        {pvt ? <EyeOff size={18} /> : <Eye size={18} />}
                        {pvt ? "Private" : "Public"}
                    </button>
                    <button className="bg-purple-600 hover:bg-purple-500 text-white px-6 py-2.5 rounded-lg flex items-center gap-2 font-medium transition-all shadow-[0_0_15px_rgba(147,51,234,0.3)]">
                        <Save size={18} /> Publish
                    </button>
                </div>
            </div>

            <div className="space-y-8">
                {/* Basic Details */}
                <div className="bg-gray-900/50 border border-gray-800 p-6 rounded-xl">
                    <h2 className="text-xl font-bold text-white mb-4">Basic Details</h2>
                    <div className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-400 mb-1">Playbook Name</label>
                            <input type="text" className="w-full bg-gray-950 border border-gray-700 focus:border-purple-500 rounded-lg py-2 px-4 text-white outline-none" placeholder="e.g. Advanced SQLi Discovery Workflow" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-400 mb-1">Description</label>
                            <textarea className="w-full bg-gray-950 border border-gray-700 focus:border-purple-500 rounded-lg py-2 px-4 text-white outline-none h-24 resize-none" placeholder="Brief summary of what this strategy achieves..."></textarea>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-400 mb-1">Category</label>
                                <select className="w-full bg-gray-950 border border-gray-700 focus:border-purple-500 rounded-lg py-2 px-4 text-white outline-none">
                                    {categories.map(c => <option key={c} value={c}>{c}</option>)}
                                </select>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-400 mb-1">Difficulty</label>
                                <select className="w-full bg-gray-950 border border-gray-700 focus:border-purple-500 rounded-lg py-2 px-4 text-white outline-none">
                                    <option>Beginner</option>
                                    <option>Intermediate</option>
                                    <option>Advanced</option>
                                </select>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Steps */}
                <div className="bg-gray-900/50 border border-gray-800 p-6 rounded-xl">
                    <div className="flex justify-between items-center mb-6">
                        <h2 className="text-xl font-bold text-white">Methodology Steps</h2>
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
                                    <div className="w-8 h-8 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-400 flex items-center justify-center font-bold text-sm">
                                        {step.id}
                                    </div>
                                    <input type="text" className="flex-1 bg-transparent border-b border-gray-700 focus:border-purple-500 py-1 text-white outline-none font-medium" placeholder="Step Title (e.g. Initial Recon)" />
                                </div>

                                <div className="space-y-4 ml-11">
                                    <div>
                                        <label className="block text-xs font-medium text-gray-500 mb-1">Goal</label>
                                        <input type="text" className="w-full bg-gray-900 border border-gray-800 focus:border-purple-500 rounded py-1.5 px-3 text-sm text-gray-300 outline-none" placeholder="What is the objective of this step?" />
                                    </div>
                                    <div className="grid grid-cols-2 gap-4">
                                        <div>
                                            <label className="block text-xs font-medium text-gray-500 mb-1">Recommended Tools (comma separated)</label>
                                            <input type="text" className="w-full bg-gray-900 border border-gray-800 focus:border-purple-500 rounded py-1.5 px-3 text-sm text-gray-300 outline-none" placeholder="e.g. Nmap, ffuf" />
                                        </div>
                                        <div>
                                            <label className="block text-xs font-medium text-gray-500 mb-1">Expected Outputs (comma separated)</label>
                                            <input type="text" className="w-full bg-gray-900 border border-gray-800 focus:border-purple-500 rounded py-1.5 px-3 text-sm text-gray-300 outline-none" placeholder="e.g. Open Ports, Hidden Endpoints" />
                                        </div>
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
