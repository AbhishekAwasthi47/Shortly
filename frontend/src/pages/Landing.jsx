import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Zap, Shield, BarChart3 } from 'lucide-react';

const Landing = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { y: 10, opacity: 0 },
    visible: { 
      y: 0, 
      opacity: 1,
      transition: { duration: 0.5, ease: "easeOut" }
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[calc(100vh-3.5rem)] px-4 py-20">
      <motion.div 
        className="max-w-5xl w-full text-center"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Version badge removed per user request */}

        <motion.h1 variants={itemVariants} className="text-5xl md:text-7xl font-bold tracking-tighter mb-6 text-primary">
          Shorten links.<br />
          Expand reach.
        </motion.h1>

        <motion.p variants={itemVariants} className="text-lg text-secondary max-w-xl mx-auto mb-10 leading-relaxed font-normal">
          A minimalist, high-performance URL shortener designed for modern teams. Build, track, and manage your links with precision.
        </motion.p>

        <motion.div variants={itemVariants} className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link to="/register" className="w-full sm:w-auto px-6 py-2.5 bg-white hover:bg-gray-200 text-black rounded-lg font-medium transition-colors flex items-center justify-center space-x-2 text-sm">
            <span>Start Deploying</span>
            <ArrowRight size={16} />
          </Link>
          <a href="#features" className="w-full sm:w-auto px-6 py-2.5 bg-transparent hover:bg-surface border border-white/10 text-primary rounded-lg font-medium transition-colors flex items-center justify-center text-sm">
            Documentation
          </a>
        </motion.div>

        <motion.div variants={itemVariants} id="features" className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-32 text-left">
          <div className="glass-card p-6 hover:bg-surfaceHover">
            <Zap size={20} className="text-primary mb-4" />
            <h3 className="text-sm font-semibold mb-2">Edge Infrastructure</h3>
            <p className="text-xs text-secondary leading-relaxed">Global routing ensures your redirects happen in milliseconds, no matter where your users are located.</p>
          </div>
          <div className="glass-card p-6 hover:bg-surfaceHover">
            <BarChart3 size={20} className="text-primary mb-4" />
            <h3 className="text-sm font-semibold mb-2">Real-time Analytics</h3>
            <p className="text-xs text-secondary leading-relaxed">Monitor engagement with precision. Track clicks, geographic data, and referrers from a unified dashboard.</p>
          </div>
          <div className="glass-card p-6 hover:bg-surfaceHover">
            <Shield size={20} className="text-primary mb-4" />
            <h3 className="text-sm font-semibold mb-2">Enterprise Security</h3>
            <p className="text-xs text-secondary leading-relaxed">Built with robust encryption and automated abuse prevention to keep your links and data secure.</p>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default Landing;
