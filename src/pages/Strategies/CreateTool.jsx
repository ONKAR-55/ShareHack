import { useState } from 'react';
import { ArrowLeft, Save, Lock, Eye, EyeOff } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { toolCategories } from '../../data/tools';

const isAuthenticated = true;

const CreateTool = () => {
    const navigate = useNavigate();
    const [pvt, setPvt] = useState(false);

    if (!isAuthenticated) {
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
                    <button className="w-full bg-red-600 hover:bg-red-500 text-white font-semibold py-3 px-6 rounded-lg transition-colors">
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
            <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-gray-400 hover:text-red-400 transition-colors mb-8 font-medium">
                <ArrowLeft size={20} /> <span>Back to Strategies</span>
            </button>

            <div className="mb-8 border-b border-gray-800 pb-6 flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-bold text-white mb-2">Add Custom Tool</h1>
                    <p className="text-gray-400">Document a specific tool, script, or utility for your workflows.</p>
                </div>
                <div className="flex items-center gap-2">
                    <button onClick={() => setPvt(!pvt)} className={` ${!pvt ? 'bg-red-600 hover:bg-red-500' : 'bg-gray-600 hover:bg-gray-500'} text-white px-6 py-2.5 rounded-lg flex items-center gap-2 font-medium transition-all shadow-[0_0_15px_rgba(239,68,68,0.3)] ${!pvt ? 'bg-red-600 hover:bg-red-500' : 'bg-gray-600 hover:bg-gray-500'}`}>
                        {pvt ? <EyeOff size={18} /> : <Eye size={18} />}
                        {pvt ? "Private" : "Public"}
                    </button>
                    <button className="bg-red-600 hover:bg-red-500 text-white px-6 py-2.5 rounded-lg flex items-center gap-2 font-medium transition-all shadow-[0_0_15px_rgba(239,68,68,0.3)]">
                        <Save size={18} /> Publish
                    </button>
                </div>
            </div>

            <div className="space-y-8">
                <div className="bg-gray-900/50 border border-gray-800 p-6 rounded-xl">
                    <h2 className="text-xl font-bold text-white mb-4">Basic Details</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="md:col-span-2">
                            <label className="block text-sm font-medium text-gray-400 mb-1">Tool Name</label>
                            <input type="text" className="w-full bg-gray-950 border border-gray-700 focus:border-red-500 rounded-lg py-2 px-4 text-white outline-none" placeholder="e.g. Custom Fuzzer script" />
                        </div>
                        <div className="md:col-span-2">
                            <label className="block text-sm font-medium text-gray-400 mb-1">Short Description</label>
                            <textarea className="w-full bg-gray-950 border border-gray-700 focus:border-red-500 rounded-lg py-2 px-4 text-white outline-none h-20 resize-none" placeholder="What does this tool do?"></textarea>
                        </div>
                        <div>   
                            <label className="block text-sm font-medium text-gray-400 mb-1">Category</label>
                            <select className="w-full bg-gray-950 border border-gray-700 focus:border-red-500 rounded-lg py-2 px-4 text-white outline-none">
                                {toolCategories.map(c => <option key={c} value={c}>{c}</option>)}
                            </select>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-400 mb-1">Difficulty</label>
                            <select className="w-full bg-gray-950 border border-gray-700 focus:border-red-500 rounded-lg py-2 px-4 text-white outline-none">
                                <option>Beginner</option>
                                <option>Intermediate</option>
                                <option>Advanced</option>
                            </select>
                        </div>
                        <div className="md:col-span-2">
                            <label className="block text-sm font-medium text-gray-400 mb-1">Official Website / Repo URL</label>
                            <input type="url" className="w-full bg-gray-950 border border-gray-700 focus:border-red-500 rounded-lg py-2 px-4 text-white outline-none" placeholder="https://github.com/..." />
                        </div>
                    </div>
                </div>

                <div className="bg-gray-900/50 border border-gray-800 p-6 rounded-xl">
                    <h2 className="text-xl font-bold text-white mb-4">Installation & Setup</h2>
                    <div className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-400 mb-1">Linux Instructions</label>
                            <input type="text" className="w-full bg-gray-950 border border-gray-700 focus:border-red-500 rounded-lg py-2 px-4 font-mono text-sm text-green-400 outline-none" placeholder="git clone ..." />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-400 mb-1">Prerequisites (comma separated)</label>
                            <input type="text" className="w-full bg-gray-950 border border-gray-700 focus:border-red-500 rounded-lg py-2 px-4 text-white outline-none" placeholder="e.g. Python 3, pip" />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CreateTool;
