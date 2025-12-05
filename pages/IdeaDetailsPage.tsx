import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { StartupIdea } from '../types';
import { getLibrary, getDailyIdea } from '../services/storageService';
import { Button } from '../components/Button';
import { ArrowLeft, CheckCircle2, Code2, Target, Rocket, Lightbulb, Monitor } from 'lucide-react';

export const IdeaDetailsPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [idea, setIdea] = useState<StartupIdea | null>(null);

  useEffect(() => {
    if (!id) return;
    
    // Check daily first
    const daily = getDailyIdea();
    if (daily && daily.id === id) {
      setIdea(daily);
      return;
    }

    // Check library
    const library = getLibrary();
    const found = library.find(i => i.id === id);
    if (found) {
      setIdea(found);
      return;
    }
    
    // Not found
    navigate('/library');
  }, [id, navigate]);

  if (!idea) return null;

  return (
    <div className="space-y-8 fade-in">
      <Button variant="ghost" size="sm" onClick={() => navigate(-1)} icon={<ArrowLeft size={16} />}>
        Back
      </Button>

      <div className="space-y-4">
        <h1 className="text-4xl md:text-5xl font-serif font-bold text-zinc-900">{idea.name}</h1>
        <p className="text-xl text-zinc-600 font-light leading-relaxed">{idea.coreIdea}</p>
        <div className="flex flex-wrap gap-2 pt-2">
            {idea.techStack.map(stack => (
                <span key={stack} className="px-3 py-1 bg-zinc-100 text-zinc-600 text-sm rounded-md font-mono">
                    {stack}
                </span>
            ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
        {/* Left Column: Validation & MVP */}
        <div className="md:col-span-2 space-y-12">
            
            {/* Validation Section */}
            <section className="bg-white p-6 md:p-8 rounded-xl border border-zinc-200 shadow-sm">
                <div className="flex items-center space-x-3 mb-6">
                    <div className="p-2 bg-green-100 text-green-700 rounded-lg">
                        <CheckCircle2 size={24} />
                    </div>
                    <h3 className="text-xl font-bold text-zinc-900">Validation Strategy</h3>
                </div>
                <ul className="space-y-4">
                    {idea.validation.map((step, idx) => (
                        <li key={idx} className="flex items-start space-x-3 text-zinc-600">
                            <span className="font-mono text-zinc-300 font-bold select-none">{idx + 1}.</span>
                            <span>{step}</span>
                        </li>
                    ))}
                </ul>
            </section>

            {/* MVP Section */}
            <section className="bg-white p-6 md:p-8 rounded-xl border border-zinc-200 shadow-sm">
                <div className="flex items-center space-x-3 mb-6">
                    <div className="p-2 bg-blue-100 text-blue-700 rounded-lg">
                        <Rocket size={24} />
                    </div>
                    <h3 className="text-xl font-bold text-zinc-900">MVP Specs</h3>
                </div>
                <ul className="space-y-4">
                    {idea.mvp.map((feat, idx) => (
                        <li key={idx} className="flex items-start space-x-3 text-zinc-600">
                             <span className="w-1.5 h-1.5 mt-2 rounded-full bg-zinc-300 shrink-0" />
                            <span>{feat}</span>
                        </li>
                    ))}
                </ul>
            </section>
            
             {/* Tech Implementation Section */}
             <section className="bg-zinc-900 text-white p-6 md:p-8 rounded-xl shadow-md">
                <div className="flex items-center space-x-3 mb-6">
                    <div className="p-2 bg-zinc-800 text-zinc-200 rounded-lg">
                        <Code2 size={24} />
                    </div>
                    <h3 className="text-xl font-bold">Ignite Prompt</h3>
                </div>
                <p className="text-zinc-400 mb-4 font-light">
                    Copy this into your favorite coding assistant to start building immediately:
                </p>
                <div className="bg-black/50 p-4 rounded-lg font-mono text-sm text-green-400 border border-zinc-700 select-all">
                    {idea.ignitePrompt}
                </div>
            </section>

        </div>

        {/* Right Column: Stretch & UI */}
        <div className="space-y-8">
            
            <div className="bg-zinc-50 p-6 rounded-xl border border-zinc-200">
                <div className="flex items-center space-x-2 mb-4 text-zinc-900">
                    <Target size={20} />
                    <h4 className="font-bold">Stretch Goals</h4>
                </div>
                <ul className="space-y-3 text-sm text-zinc-600">
                    {idea.stretch.map((s, i) => (
                         <li key={i} className="flex items-start space-x-2">
                             <span className="text-zinc-300">•</span>
                             <span>{s}</span>
                         </li>
                    ))}
                </ul>
            </div>

            <div className="bg-zinc-50 p-6 rounded-xl border border-zinc-200">
                <div className="flex items-center space-x-2 mb-4 text-zinc-900">
                    <Monitor size={20} />
                    <h4 className="font-bold">UI Hint</h4>
                </div>
                <p className="text-sm text-zinc-600 leading-relaxed">
                    {idea.uiHint}
                </p>
            </div>

            <div className="bg-zinc-50 p-6 rounded-xl border border-zinc-200">
                 <div className="flex items-center space-x-2 mb-4 text-zinc-900">
                    <Lightbulb size={20} />
                    <h4 className="font-bold">The Pitch</h4>
                </div>
                 <p className="text-sm text-zinc-600 leading-relaxed italic">
                    "{idea.readmeSummary}"
                </p>
            </div>

        </div>
      </div>
    </div>
  );
};
