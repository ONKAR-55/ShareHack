import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import * as Icons from 'lucide-react';
import { useAuth } from '../../../context/AuthContext';

const BuildButton = ({
  accentColor = "blue",
  highlightText = "Methodology",
  titlePrefix = "Have a ",
  titleSuffix = "to share?",
  description = "Create your own playbook to document your workflow, share it with the community.",
  linkTo = "/strategies/create-playbook",
  buttonText = "Build Your Playbook",
  iconName = "PlusCircle"
}) => {
  const IconComponent = Icons[iconName];
  const { user } = useAuth();
  const navigate = useNavigate();

  const handleClick = (e) => {
    e.preventDefault();
    if (user) {
      navigate(linkTo);
    } else {
      navigate('/auth/login');
    }
  };

  // Theme definitions
  const themes = {
    blue: {
      bgFrom: 'from-blue-900/20',
      bgTo: 'to-indigo-900/20',
      border: 'border-blue-500/20',
      barFrom: 'from-blue-500',
      barTo: 'to-indigo-500',
      highlightText: 'text-blue-600',
      btnBg: 'bg-blue-600',
      btnHover: 'hover:bg-blue-500',
      btnShadow: 'shadow-[0_0_20px_rgba(59,130,246,0.4)]',
    },
    red: {
      bgFrom: 'from-red-900/20',
      bgTo: 'to-orange-900/20',
      border: 'border-red-500/20',
      barFrom: 'from-red-500',
      barTo: 'to-orange-500',
      highlightText: 'text-red-700',
      btnBg: 'bg-red-700',
      btnHover: 'hover:bg-red-600',
      btnShadow: 'shadow-[0_0_20px_rgba(239,68,68,0.15)]',
    }
  };

  const currentTheme = themes[accentColor] || themes.blue;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className={`w-full mt-12 bg-linear-to-r ${currentTheme.bgFrom} ${currentTheme.bgTo} border ${currentTheme.border} rounded-2xl p-8 md:p-12 text-center relative overflow-hidden`}
    >
      <div className={`absolute top-0 left-0 w-full h-1 bg-linear-to-r ${currentTheme.barFrom} ${currentTheme.barTo}`} />
      <h2 className="text-3xl font-bold text-white mb-4">
        {titlePrefix} <span className={currentTheme.highlightText}> {highlightText} </span> {titleSuffix}
      </h2>
      <p className="text-gray-400 mb-8 max-w-2xl mx-auto leading-relaxed">
        {description}
      </p>
      <button onClick={handleClick}
        className={`${currentTheme.btnBg} ${currentTheme.btnHover} text-white font-semibold py-3 px-8 rounded-lg ${currentTheme.btnShadow} transition-all inline-flex items-center justify-center gap-2 mx-auto`}
        style={{ display: 'inline-flex' }}>
        {IconComponent && <IconComponent size={20} />}
        {buttonText}
      </button>
    </motion.div>
  );
};

export default BuildButton;
