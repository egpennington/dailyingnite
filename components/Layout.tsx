import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Flame, Library, Menu, X } from 'lucide-react';

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);

  const isActive = (path: string) => location.pathname === path;

  return (
    <div className="min-h-screen flex flex-col bg-zinc-50 text-zinc-900 font-sans selection:bg-zinc-900 selection:text-white">
      {/* Header */}
      <header className="sticky top-0 z-40 w-full backdrop-blur-md bg-white/70 border-b border-zinc-200/50">
        <div className="max-w-4xl mx-auto px-4 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center space-x-2 group">
            <div className="p-1.5 bg-zinc-900 text-white rounded-md group-hover:scale-105 transition-transform">
              <Flame size={20} fill="currentColor" />
            </div>
            <span className="font-serif text-xl font-bold tracking-tight">DailyIgnite</span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center space-x-6">
            <Link 
              to="/" 
              className={`text-sm font-medium transition-colors ${isActive('/') ? 'text-zinc-900' : 'text-zinc-500 hover:text-zinc-900'}`}
            >
              Today's Idea
            </Link>
            <Link 
              to="/library" 
              className={`text-sm font-medium transition-colors ${isActive('/library') ? 'text-zinc-900' : 'text-zinc-500 hover:text-zinc-900'}`}
            >
              Library
            </Link>
          </nav>

          {/* Mobile Menu Button */}
          <button 
            className="md:hidden p-2 text-zinc-600 hover:text-zinc-900"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Nav */}
        {isMenuOpen && (
          <div className="md:hidden absolute top-16 left-0 w-full bg-white border-b border-zinc-200 p-4 shadow-lg animate-in slide-in-from-top-2">
            <nav className="flex flex-col space-y-4">
              <Link 
                to="/" 
                onClick={() => setIsMenuOpen(false)}
                className={`flex items-center space-x-2 p-2 rounded-md ${isActive('/') ? 'bg-zinc-100 font-medium' : 'text-zinc-600'}`}
              >
                <Flame size={18} />
                <span>Today's Idea</span>
              </Link>
              <Link 
                to="/library" 
                onClick={() => setIsMenuOpen(false)}
                className={`flex items-center space-x-2 p-2 rounded-md ${isActive('/library') ? 'bg-zinc-100 font-medium' : 'text-zinc-600'}`}
              >
                <Library size={18} />
                <span>My Library</span>
              </Link>
            </nav>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-1 w-full max-w-4xl mx-auto px-4 py-8 md:py-12">
        {children}
      </main>

      {/* Footer */}
      <footer className="border-t border-zinc-200 py-8 mt-auto bg-white">
        <div className="max-w-4xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center text-zinc-500 text-sm">
          <p>© {new Date().getFullYear()} penguinPrime · DailyIgnite</p>
          <div className="mt-2 md:mt-0 flex space-x-4">
            <span>Powered by Gemini 2.5</span>
            <span>Est. 2025</span>
          </div>
        </div>
      </footer>
    </div>
  );
};
