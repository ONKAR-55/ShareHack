import { Settings } from 'lucide-react';
import { motion } from 'framer-motion';

const Maintenance = () => {
  return (
    <div className="min-h-screen bg-black flex flex-col items-center justify-center p-4">
      <div className="text-center space-y-6 max-w-md">
        <div className="flex justify-center text-green-500">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ repeat: Infinity, duration: 4, ease: "linear" }}
          >
            <Settings size={80} strokeWidth={1.5} />
          </motion.div>
        </div>
        <h1 className="text-4xl font-bold text-white">We'll be back soon!</h1>
        <p className="text-gray-400 text-lg">
          Sorry for the inconvenience but we're performing some maintenance at the moment. 
          If you need to you can always contact us, otherwise we'll be back online shortly!
        </p>
      </div>
    </div>
  );
};

export default Maintenance;
