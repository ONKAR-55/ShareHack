import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Terminal, Shield, Zap, ChevronRight } from "lucide-react";

const Hero = () => {
    const navigate = useNavigate();

    return (
        <motion.div className="relative w-full max-w-7xl mx-auto px-4 py-20 lg:py-32 overflow-hidden flex flex-col items-center justify-center min-h-[80vh]">
            <motion.div
                className="flex flex-col items-center text-center z-10"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
            >

                <motion.div
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.2, duration: 1 }}
                >
                    {/* Main Heading */}
                    <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-white mb-6 leading-tight">
                        Join The <span className="text-transparent bg-clip-text bg-linear-to-r from-green-400 to-emerald-500">Elite</span>
                    </h1>

                    {/* Subtitle */}
                    <p className="max-w-2xl text-lg md:text-xl text-gray-400 mb-10 leading-relaxed">
                        Learn the tools, train your mind, and enhance your skills <span className="text-gray-300 font-semibold">at one place.</span> Unlock your full potential with expert-curated resources.
                    </p>
                </motion.div>

                {/* Call to Actions */}
                <motion.div
                    className="flex flex-col sm:flex-row gap-4 sm:gap-6 w-full sm:w-auto"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4, duration: 0.6 }}
                >
                    <button
                        onClick={() => navigate("/auth/register")}
                        className="group relative inline-flex items-center justify-center px-8 py-3.5 text-base font-semibold text-white bg-green-600 rounded-lg overflow-hidden transition-all duration-300 hover:bg-green-500 hover:shadow-[0_0_20px_rgba(34,197,94,0.4)]"
                    >
                        <span className="relative z-10 flex items-center gap-2">
                            Get Started
                            <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
                        </span>
                    </button>

                    <button
                        onClick={() => navigate("/tools")}
                        className="group inline-flex items-center justify-center px-8 py-3.5 text-base font-semibold text-green-400 bg-gray-900/50 border border-green-500/30 rounded-lg backdrop-blur-sm transition-all duration-300 hover:text-white hover:bg-green-500/10 hover:border-green-500/60 shadow-[0_0_15px_rgba(0,0,0,0.5)]"
                    >
                        <Terminal className="mr-2 text-green-500 group-hover:text-green-400 transition-colors" size={20} />
                        Explore Tools
                    </button>
                </motion.div>

                {/* Floating Elements for aesthetics */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.8, duration: 1.5 }}
                >
                    <motion.div
                        animate={{ y: [0, -10, 0] }}
                        transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                        className="absolute hidden md:flex items-center justify-center w-16 h-16 rounded-2xl bg-gray-900/60 border border-gray-700/50 shadow-[0_8px_30px_rgb(0,0,0,0.12)] backdrop-blur-md top-10 left-10 lg:left-20 xl:left-40 -rotate-12"
                    >
                        <Shield className="text-emerald-400" size={32} />
                    </motion.div>

                    <motion.div
                        animate={{ y: [0, 15, 0] }}
                        transition={{ repeat: Infinity, duration: 5, ease: "easeInOut", delay: 1 }}
                        className="absolute hidden md:flex items-center justify-center w-14 h-14 rounded-2xl bg-gray-900/60 border border-gray-700/50 shadow-[0_8px_30px_rgb(0,0,0,0.12)] backdrop-blur-md bottom-20 right-10 lg:right-20 xl:right-40 rotate-12"
                    >
                        <Terminal className="text-green-500" size={28} />
                    </motion.div>
                </motion.div>
            </motion.div>
        </motion.div>
    );
};

export default Hero;