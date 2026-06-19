import { Link } from 'react-router-dom';
import { ShieldAlert, ArrowLeft } from 'lucide-react';

const Unauthorized = () => {
  return (
    <div className="min-h-screen bg-black flex flex-col items-center justify-center p-4">
      <div className="text-center space-y-6 max-w-md">
        <div className="flex justify-center text-red-500">
          <ShieldAlert size={80} strokeWidth={1.5} />
        </div>
        <h1 className="text-4xl font-bold text-white">Access Denied</h1>
        <p className="text-gray-400 text-lg">
          You don't have the required permissions to view this page. If you believe this is an error, please contact support.
        </p>
        <div className="pt-4">
          <Link 
            to="/" 
            className="inline-flex items-center gap-2 px-6 py-3 bg-green-600 hover:bg-green-500 text-white rounded-lg font-medium transition-colors"
          >
            <ArrowLeft size={18} />
            Return Home
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Unauthorized;
