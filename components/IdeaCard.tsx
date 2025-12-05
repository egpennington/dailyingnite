import React from 'react';
import { StartupIdea } from '../types';
import { Clock, BarChart, Layers, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

interface IdeaCardProps {
  idea: StartupIdea;
  compact?: boolean;
}

export const IdeaCard: React.FC<IdeaCardProps> = ({ idea, compact = false }) => {
  const difficultyColor = {
    "Easy": "bg-green-100 text-green-800",
    "Medium": "bg-yellow-100 text-yellow-800",
    "Hard": "bg-red-100 text-red-800"
  };

  return (
    <div className="group relative bg-white rounded-xl border border-zinc-200 shadow-sm hover:shadow-md transition-all duration-300 overflow-hidden">
      <div className="p-6 md:p-8">
        {/* Header Tags */}
        <div className="flex flex-wrap gap-2 mb-4">
          <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-zinc-100 text-zinc-600 uppercase tracking-wider">
            {idea.category}
          </span>
          <span className={`px-2.5 py-1 rounded-full text-xs font-semibold uppercase tracking-wider ${difficultyColor[idea.difficulty]}`}>
            {idea.difficulty}
          </span>
        </div>

        {/* Title & Core Idea */}
        <h2 className={`font-serif font-bold text-zinc-900 mb-3 ${compact ? 'text-2xl' : 'text-3xl md:text-4xl'}`}>
          {idea.name}
        </h2>
        <p className={`text-zinc-600 font-light leading-relaxed mb-6 ${compact ? 'text-base line-clamp-3' : 'text-lg md:text-xl'}`}>
          {idea.coreIdea}
        </p>

        {/* Meta Grid */}
        <div className="grid grid-cols-2 gap-4 border-t border-zinc-100 pt-6">
          <div className="flex items-center space-x-2 text-zinc-500 text-sm">
            <Clock size={16} />
            <span>{idea.timeEstimate}</span>
          </div>
          <div className="flex items-center space-x-2 text-zinc-500 text-sm">
            <Layers size={16} />
            <span className="truncate">{idea.techStack.slice(0, 2).join(', ')}{idea.techStack.length > 2 ? '...' : ''}</span>
          </div>
        </div>

        {/* Action (If compact/library view) */}
        {compact && (
          <div className="mt-6 flex justify-end">
            <Link 
              to={`/idea/${idea.id}`} 
              className="inline-flex items-center text-sm font-semibold text-zinc-900 hover:underline group-hover:translate-x-1 transition-transform"
            >
              View Details <ArrowRight size={16} className="ml-1" />
            </Link>
          </div>
        )}
      </div>
      
      {/* Decorative Gradient Bar */}
      <div className="h-1.5 w-full bg-gradient-to-r from-zinc-200 via-zinc-400 to-zinc-200 opacity-50"></div>
    </div>
  );
};
