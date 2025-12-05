import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { StartupIdea } from '../types';
import { getDailyIdea, setDailyIdea, getNextSeedIdea, saveToLibrary, isSaved, toggleFavorite, isFavorite } from '../services/storageService';
import { generateIdea } from '../services/geminiService';
import { IdeaCard } from '../components/IdeaCard';
import { Button } from '../components/Button';
import { Bookmark, Flame, Heart, RefreshCw, Mail, ArrowRight } from 'lucide-react';

export const DailyPage: React.FC = () => {
  const [idea, setIdea] = useState<StartupIdea | null>(null);
  const [loading, setLoading] = useState(true);
  const [igniting, setIgniting] = useState(false);
  const [saved, setSaved] = useState(false);
  const [favorited, setFavorited] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    loadDailyIdea();
  }, []);

  const loadDailyIdea = async () => {
    setLoading(true);
    let current = getDailyIdea();
    
    if (!current) {
      // First try seed, or if you prefer pure AI for fresh days:
      // Ideally we try to generate, if fails, fallback to seed.
      // For this implementation, let's use seeds first for instant load, 
      // but user can "Reignite" to use AI.
      current = getNextSeedIdea();
      setDailyIdea(current);
    }
    
    setIdea(current);
    checkStatus(current.id);
    setLoading(false);
  };

  const checkStatus = (id: string) => {
    setSaved(isSaved(id));
    setFavorited(isFavorite(id));
  };

  const handleReignite = async () => {
    setIgniting(true);
    try {
      // Use Gemini to get a fresh idea
      const newIdea = await generateIdea();
      setIdea(newIdea);
      setDailyIdea(newIdea);
      checkStatus(newIdea.id);
    } catch (error) {
      console.error("Failed to ignite", error);
      // Fallback to next seed if API fails
      const seed = getNextSeedIdea();
      setIdea(seed);
      setDailyIdea(seed);
      checkStatus(seed.id);
    } finally {
      setIgniting(false);
    }
  };

  const handleSave = () => {
    if (!idea) return;
    saveToLibrary(idea);
    setSaved(true);
  };

  const handleFavorite = () => {
    if (!idea) return;
    const newStatus = !favorited;
    toggleFavorite(idea.id, newStatus);
    setFavorited(newStatus);
    // If we favorite, we auto-save
    if (newStatus && !saved) {
      setSaved(true);
    }
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] animate-pulse">
        <Flame size={48} className="text-zinc-300 mb-4" />
        <p className="text-zinc-400 font-light">Curating today's spark...</p>
      </div>
    );
  }

  if (!idea) return null;

  return (
    <div className="space-y-8 fade-in">
      {/* Intro */}
      <div className="text-center space-y-2 mb-8">
        <h1 className="text-4xl md:text-5xl font-serif font-bold tracking-tight text-zinc-900">
          Daily Spark
        </h1>
        <p className="text-zinc-500 font-light text-lg">
          One validated startup idea, delivered fresh every day.
        </p>
      </div>

      {/* Main Card Area */}
      <div className="relative">
        {igniting && (
          <div className="absolute inset-0 z-10 bg-white/80 backdrop-blur-sm flex items-center justify-center rounded-xl transition-all duration-300">
             <RefreshCw className="animate-spin text-zinc-800" size={48} />
          </div>
        )}
        <IdeaCard idea={idea} />
      </div>

      {/* Action Bar */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-4 p-4 bg-white rounded-xl border border-zinc-100 shadow-sm">
        <div className="flex gap-2 w-full md:w-auto">
           <Button 
            onClick={handleSave} 
            variant={saved ? "ghost" : "outline"}
            disabled={saved}
            className="flex-1 md:flex-none"
            icon={saved ? <Bookmark fill="currentColor" size={18}/> : <Bookmark size={18} />}
          >
            {saved ? "Saved to Library" : "Save for Later"}
          </Button>
          <Button 
            onClick={handleFavorite}
            variant="ghost"
            className={`flex-1 md:flex-none ${favorited ? 'text-red-500 hover:text-red-600 hover:bg-red-50' : ''}`}
            icon={<Heart fill={favorited ? "currentColor" : "none"} size={18} />}
          >
            {favorited ? "Favorited" : "Favorite"}
          </Button>
        </div>

        <div className="flex gap-2 w-full md:w-auto">
          <Button 
            onClick={handleReignite} 
            variant="ghost"
            icon={<RefreshCw size={18} />}
            className="flex-1 md:flex-none"
          >
            Re-Ignite
          </Button>
          <Button 
            onClick={() => navigate('/email', { state: { idea } })}
            variant="secondary"
            icon={<Mail size={18} />}
            className="flex-1 md:flex-none"
          >
            Email Me
          </Button>
           <Button 
            onClick={() => navigate(`/idea/${idea.id}`)}
            variant="primary"
            icon={<ArrowRight size={18} />}
            className="flex-1 md:flex-none"
          >
            Full Details
          </Button>
        </div>
      </div>
    </div>
  );
};
