import { motion } from 'framer-motion';
import { Mail, MessageSquare} from 'lucide-react';

const Contact = () => {
  return (
    <div className="w-full max-w-4xl mx-auto px-4 py-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gray-900/40 border border-gray-800 rounded-2xl p-8 md:p-12 shadow-xl relative overflow-hidden text-center"
      >
        <div className="absolute top-0 left-0 w-full h-1 bg-linear-to-r from-purple-500 to-green-500" />
        
        <h1 className="text-4xl font-bold text-white mb-6">Contact Us</h1>
        <p className="text-gray-300 mb-10 max-w-2xl mx-auto leading-relaxed">
          Have a question, feedback, or found a security issue? or any other trouble. Please contact us.
        </p>

        <div className="grid grid-cols-1 gap-6 max-w-3xl mx-auto">
          {/* Support Email */}
          <a href="mailto:support@sharehack.com" className="bg-gray-800/50 hover:bg-gray-800 border border-gray-700 hover:border-purple-500/50 p-6 rounded-xl transition-all flex flex-col items-center gap-4 group">
            <div className="bg-purple-500/20 p-4 rounded-full text-purple-400 group-hover:scale-110 transition-transform">
              <Mail size={32} />
            </div>
            <div>
              <h3 className="text-lg font-bold text-white mb-1">General Support</h3>
              <h1 className="text-gray-400 text-lg">onkar.work25@gmail.com</h1>
            </div>
          </a>

          {/* Security Email */}
          {/* <a href="mailto:security@sharehack.com" className="bg-gray-800/50 hover:bg-gray-800 border border-gray-700 hover:border-red-500/50 p-6 rounded-xl transition-all flex flex-col items-center gap-4 group">
            <div className="bg-red-500/20 p-4 rounded-full text-red-400 group-hover:scale-110 transition-transform">
              <MessageSquare size={32} />
            </div>
            <div>
              <h3 className="text-lg font-bold text-white mb-1">Security Reports</h3>
              <p className="text-gray-400 text-sm">security@sharehack.com</p>
            </div>
          </a> */}
        </div>
      </motion.div>
    </div>
  );
};

export default Contact;
