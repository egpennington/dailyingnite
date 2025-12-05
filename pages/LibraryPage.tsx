import React, { useEffect, useState } from 'react';
import { StartupIdea } from '../types';
import { getLibrary, removeFromLibrary } from '../services/storageService';
import { IdeaCard } from '../components/IdeaCard';
import { Button } from '../components/Button';
import { Trash2, Heart } from 'lucide-react';
import { Link } from 'react-router-dom';

export const LibraryPage: React.FC = () => {
  const [library, setLibrary] = useState<StartupIdea[]>([]);
  const [filter, setFilter] = useState<'all' | 'favorites'>('all');

  useEffect(() => {
    loadLibrary();
  }, []);

  const loadLibrary = () => {
    setLibrary(getLibrary());
  };

  const handleDelete = (e: React.MouseEvent, id: string) => {
    e.preventDefault();
    e.stopPropagation(); // Prevent card click
    if (window.confirm('Remove this idea from your library?')) {
      removeFromLibrary(id);
      loadLibrary();
    }
  };

  const filteredLibrary = filter === 'all' 
    ? library 
    : library.filter(i => i.isFavorite);

  return (
    <div className="space-y-8 fade-in">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
           <h1 className="text-3xl font-serif font-bold text-zinc-900">Your Library</h1>
           <p className="text-zinc-500 mt-1">
             {library.length} {library.length === 1 ? 'idea' : 'ideas'} collected
           </p>
        </div>
        
        <div className="flex gap-2 p-1 bg-zinc-100 rounded-lg self-start">
          <button
            onClick={() => setFilter('all')}
            className={`px-4 py-1.5 text-sm font-medium rounded-md transition-all ${
              filter === 'all' ? 'bg-white text-zinc-900 shadow-sm' : 'text-zinc-500 hover:text-zinc-900'
            }`}
          >
            All
          </button>
           <button
            onClick={() => setFilter('favorites')}
            className={`px-4 py-1.5 text-sm font-medium rounded-md transition-all ${
              filter === 'favorites' ? 'bg-white text-zinc-900 shadow-sm' : 'text-zinc-500 hover:text-zinc-900'
            }`}
          >
            Favorites
          </button>
        </div>
      </div>

      {filteredLibrary.length === 0 ? (
        <div className="py-20 text-center bg-white rounded-xl border border-zinc-200 border-dashed">
          <p className="text-zinc-400 mb-4">Your library is empty.</p>
          <Link to="/">
             <Button variant="outline">Discover Today's Idea</Button>
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6">
          {filteredLibrary.map(idea => (
            <div key={idea.id} className="relative group">
              <IdeaCard idea={idea} compact />
              <div className="absolute top-4 right-4 flex space-x-2 opacity-0 group-hover:opacity-100 transition-opacity">
                {idea.isFavorite && (
                    <div className="p-2 bg-red-50 text-red-500 rounded-full">
                        <Heart size={16} fill="currentColor" />
                    </div>
                )}
                <button 
                    onClick={(e) => handleDelete(e, idea.id)}
                    className="p-2 bg-zinc-100 text-zinc-400 hover:text-red-600 hover:bg-red-50 rounded-full transition-colors"
                    title="Remove from library"
                >
                    <Trash2 size={16} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
