import { motion } from "framer-motion";
import { Shield } from "lucide-react";
import { Link } from "react-router-dom";

const BuildTool = () => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="w-full mt-12 bg-linear-to-r from-red-900/20 to-orange-900/20 border border-blue-500/20 rounded-2xl p-8 md:p-12 text-center relative overflow-hidden"
        >
            <div className="absolute top-0 left-0 w-full h-1 bg-linear-to-r from-red-500 to-orange-500" />
            <h2 className="text-3xl font-bold text-white mb-4">Have a <span className="text-red-700">Tool</span> to share?</h2>
            <p className="text-gray-400 mb-8 max-w-2xl mx-auto leading-relaxed">
                Create your own tool to document your workflow, share it with the community.
            </p>
            <Link to="/strategies/create-tool"
                className="bg-red-700 hover:bg-red-600 text-white font-semibold py-3 px-8 rounded-lg shadow-[0_0_20px_rgba(239,68,68,0.15)] transition-all flex items-center justify-center gap-2 mx-auto">
                <Shield size={20} />
                Add Your Tool
            </Link>
        </motion.div>
    );
};

export default BuildTool;