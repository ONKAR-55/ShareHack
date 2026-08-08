import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Mail, Lock, User as UserIcon, CheckCircle2, ShieldCheck, AlertCircle } from 'lucide-react';
import { motion } from 'framer-motion';
import { useAuth } from '../../context/AuthContext';

const Register = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [code, setCode] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [codeSent, setCodeSent] = useState(false);
  const [verified, setVerified] = useState(false);
  
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();
  const { register } = useAuth(); 

  const handleSendCode = () => {
    if (email) {
      setCodeSent(true);
      // Backend doesn't support email verification yet, bypassing for now
    }
  };

  const handleVerifyCode = () => {
    if (code.length >= 4) {
      setVerified(true);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    
    if (password !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }
    
    // Strict email validation: Only alphanumeric, dots, underscores, dashes allowed in local part.
    // Valid domains required. Forbids ', ||, ,, etc.
    const emailRegex = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if (!emailRegex.test(email)) {
      setError("Please enter a valid email address (e.g., yourname@gmail.com). Special characters like ', ||, , are not allowed.");
      return;
    }

    if (!verified) {
      setError("Please verify your email first (mock: enter any 4 digits).");
      return;
    }

    setIsLoading(true);
    try {
      const response = await register({ username: name, email, password });
      if (response.success) {
        navigate('/profile');
      } else {
        setError(response.message);
      }
    } catch (err) {
      setError('Registration failed.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-black flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-gray-900/80 border border-gray-800 rounded-2xl p-8 backdrop-blur-sm shadow-xl">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">Create Account</h1>
          <p className="text-gray-400 text-sm">Join the ShareHack community</p>
        </div>

        {error && (
          <div className="mb-6 p-3 bg-red-500/10 border border-red-500/20 rounded-lg flex items-start gap-2 text-red-500 text-sm">
            <AlertCircle size={18} className="shrink-0 mt-0.5" />
            <p>{error}</p>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-gray-400 text-sm font-medium mb-1.5">Full Name</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-500">
                <UserIcon size={18} />
              </div>
              <input 
                type="text" 
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full bg-gray-950 border border-gray-800 rounded-lg pl-10 pr-4 py-2.5 text-white focus:outline-none focus:border-green-500 transition-colors"
                placeholder="John Doe"
              />
            </div>
          </div>

          <div>
            <label className="block text-gray-400 text-sm font-medium mb-1.5">Email Address</label>
            <div className="flex gap-2">
              <div className="relative flex-1">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-500">
                  <Mail size={18} />
                </div>
                <input 
                  type="email" 
                  required
                  disabled={verified}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className={`w-full bg-gray-950 border ${verified ? 'border-green-500/50 text-gray-400' : 'border-gray-800 text-white'} rounded-lg pl-10 pr-4 py-2.5 focus:outline-none focus:border-green-500 transition-colors`}
                  placeholder="you@example.com"
                />
              </div>
              {!verified && (
                <button 
                  type="button"
                  onClick={handleSendCode}
                  disabled={!email || codeSent}
                  className={`px-4 rounded-lg text-sm font-medium transition-colors whitespace-nowrap ${
                    codeSent ? 'bg-gray-800 text-gray-500 cursor-not-allowed' : 'bg-gray-800 hover:bg-gray-700 text-white'
                  }`}
                >
                  {codeSent ? 'Code Sent' : 'Send Code'}
                </button>
              )}
            </div>
          </div>

          {codeSent && !verified && (
            <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }}>
              <label className="block text-gray-400 text-sm font-medium mb-1.5">Verification Code</label>
              <div className="flex gap-2">
                <input 
                  type="text" 
                  value={code}
                  onChange={(e) => setCode(e.target.value)}
                  className="flex-1 bg-gray-950 border border-gray-800 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-green-500 transition-colors"
                  placeholder="Enter code (e.g. 1234)"
                />
                {code.length > 0 && (
                  <button 
                    type="button"
                    onClick={handleVerifyCode}
                    className="px-4 bg-green-600 hover:bg-green-500 text-white rounded-lg text-sm font-medium transition-colors whitespace-nowrap"
                  >
                    Verify
                  </button>
                )}
              </div>
            </motion.div>
          )}

          {verified && (
            <div className="flex items-center gap-2 text-green-500 text-sm font-medium py-1">
              <CheckCircle2 size={16} /> Email verified successfully
            </div>
          )}

          <div>
            <label className="block text-gray-400 text-sm font-medium mb-1.5">Password</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-500">
                <Lock size={18} />
              </div>
              <input 
                type="password" 
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-gray-950 border border-gray-800 rounded-lg pl-10 pr-4 py-2.5 text-white focus:outline-none focus:border-green-500 transition-colors"
                placeholder="••••••••"
              />
            </div>
          </div>

          <div>
            <label className="block text-gray-400 text-sm font-medium mb-1.5">Re-enter Password</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-500">
                <ShieldCheck size={18} />
              </div>
              <input 
                type="password" 
                required
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="w-full bg-gray-950 border border-gray-800 rounded-lg pl-10 pr-4 py-2.5 text-white focus:outline-none focus:border-green-500 transition-colors"
                placeholder="••••••••"
              />
            </div>
          </div>

          <button 
            type="submit" 
            className="w-full bg-green-600 hover:bg-green-500 text-white font-semibold py-2.5 rounded-lg transition-colors mt-4"
          >
            Create Account
          </button>
        </form>

        <p className="mt-8 text-center text-sm text-gray-400">
          Already have an account?{' '}
          <Link to="/auth/login" className="text-green-500 hover:text-green-400 font-medium">
            Sign In
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Register;
