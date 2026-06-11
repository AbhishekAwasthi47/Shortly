import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { Link2 } from 'lucide-react';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="border-b border-white/5 bg-background/80 backdrop-blur-xl sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-14">
          <Link to="/" className="flex items-center space-x-2 group">
            <div className="bg-white text-black p-1 rounded-md">
              <Link2 size={16} strokeWidth={3} />
            </div>
            <span className="font-semibold text-sm tracking-tight text-primary">Shortly</span>
          </Link>

          <div className="flex items-center space-x-6 text-sm">
            {user ? (
              <>
                <Link 
                  to="/dashboard" 
                  className="text-secondary hover:text-primary transition-colors"
                >
                  Dashboard
                </Link>
                <button
                  onClick={handleLogout}
                  className="text-secondary hover:text-primary transition-colors"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link 
                  to="/login" 
                  className="text-secondary hover:text-primary transition-colors"
                >
                  Log in
                </Link>
                <Link 
                  to="/register" 
                  className="bg-white hover:bg-gray-200 text-black px-4 py-1.5 rounded-md font-medium transition-colors"
                >
                  Sign up
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
