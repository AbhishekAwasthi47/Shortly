import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Copy, Trash2, ExternalLink, CornerDownRight, Loader2, Check } from 'lucide-react';
import api from '../services/api';

const Dashboard = () => {
  const [urls, setUrls] = useState([]);
  const [newUrl, setNewUrl] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [isShortening, setIsShortening] = useState(false);
  const [error, setError] = useState('');
  const [copiedId, setCopiedId] = useState(null);

  const fetchUrls = async () => {
    try {
      const { data } = await api.get('/urls');
      setUrls(data);
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchUrls();
  }, []);

  const handleShorten = async (e) => {
    e.preventDefault();
    if (!newUrl) return;
    
    setIsShortening(true);
    setError('');
    try {
      const { data } = await api.post('/urls/shorten', { originalUrl: newUrl });
      setUrls([data, ...urls]);
      setNewUrl('');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to shorten URL');
    } finally {
      setIsShortening(false);
    }
  };

  const handleDelete = async (code) => {
    try {
      await api.delete(`/urls/${code}`);
      setUrls(urls.filter(url => url.shortCode !== code));
    } catch (err) {
      console.error(err);
    }
  };

  const handleCopy = (shortCode) => {
    const shortUrl = `http://localhost:5000/${shortCode}`;
    navigator.clipboard.writeText(shortUrl);
    setCopiedId(shortCode);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      
      {/* Shorten Input Section */}
      <div className="mb-12">
        <form onSubmit={handleShorten} className="relative max-w-2xl">
          <input
            type="url"
            value={newUrl}
            onChange={(e) => setNewUrl(e.target.value)}
            className="w-full bg-surface border border-white/10 rounded-lg py-3 pl-4 pr-32 text-sm text-primary placeholder-secondary focus:outline-none focus:ring-1 focus:ring-white/30 focus:border-white/30 transition-all shadow-sm"
            placeholder="Paste your long URL here..."
            required
          />
          <button
            type="submit"
            disabled={isShortening}
            className="absolute right-1 top-1 bottom-1 bg-white hover:bg-gray-200 text-black px-4 rounded-md text-sm font-medium transition-colors flex items-center disabled:opacity-70"
          >
            {isShortening ? <Loader2 size={16} className="animate-spin" /> : 'Shorten'}
          </button>
        </form>
        {error && <p className="text-red-400 text-xs mt-2 ml-1">{error}</p>}
      </div>

      {/* URL List */}
      <div>
        <div className="flex items-center justify-between mb-4 border-b border-white/5 pb-2">
          <h2 className="text-sm font-medium text-secondary">Your Links</h2>
          <span className="text-xs text-secondary bg-surface px-2 py-0.5 rounded border border-white/5">
            {urls.length} Total
          </span>
        </div>
        
        {isLoading ? (
          <div className="flex justify-center py-12">
            <Loader2 size={24} className="animate-spin text-secondary" />
          </div>
        ) : urls.length === 0 ? (
          <div className="text-center py-12 border border-dashed border-white/10 rounded-lg">
            <p className="text-sm text-secondary">No links created yet.</p>
          </div>
        ) : (
          <div className="space-y-3">
            <AnimatePresence>
              {urls.map((url) => (
                <motion.div
                  key={url.shortCode}
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="group bg-surface border border-white/5 rounded-lg p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 hover:border-white/10 transition-colors"
                >
                  <div className="flex-grow min-w-0 pr-4">
                    <div className="flex items-center space-x-3 mb-1.5">
                      <a 
                        href={`http://localhost:5000/${url.shortCode}`} 
                        target="_blank" 
                        rel="noreferrer"
                        className="text-primary text-sm font-medium hover:underline flex items-center space-x-1"
                      >
                        <span>localhost:5000/{url.shortCode}</span>
                        <ExternalLink size={12} className="text-secondary" />
                      </a>
                    </div>
                    <div className="flex items-center space-x-2 text-xs text-secondary truncate">
                      <CornerDownRight size={12} />
                      <span className="truncate max-w-[250px] sm:max-w-md">{url.originalUrl}</span>
                      <span className="px-1.5 py-0.5 bg-white/5 rounded text-[10px]">
                        {url.clicks} clicks
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center space-x-2 w-full sm:w-auto justify-end opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity">
                    <button
                      onClick={() => handleCopy(url.shortCode)}
                      className="p-1.5 text-secondary hover:text-primary hover:bg-white/5 rounded-md transition-colors tooltip relative group/btn"
                    >
                      {copiedId === url.shortCode ? <Check size={14} className="text-green-400" /> : <Copy size={14} />}
                      <span className="absolute -top-7 left-1/2 -translate-x-1/2 bg-surface border border-white/10 text-[10px] px-2 py-1 rounded opacity-0 group-hover/btn:opacity-100 transition-opacity pointer-events-none whitespace-nowrap">
                        {copiedId === url.shortCode ? 'Copied' : 'Copy'}
                      </span>
                    </button>
                    <button
                      onClick={() => handleDelete(url.shortCode)}
                      className="p-1.5 text-secondary hover:text-red-400 hover:bg-red-400/10 rounded-md transition-colors"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
