import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { StartupIdea } from '../types';
import { Button } from '../components/Button';
import { ArrowLeft, Send, Check } from 'lucide-react';
import { EMAIL_SUBJECT_PREFIX } from '../constants';

export const EmailPage: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent'>('idle');
  
  // Safe access to state idea
  const idea = (location.state as any)?.idea as StartupIdea | undefined;

  useEffect(() => {
    if (!idea) {
      navigate('/');
    }
  }, [idea, navigate]);

  if (!idea) return null;

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setStatus('sending');
    
    // Simulate API call time
    setTimeout(() => {
        setStatus('sent');
    }, 1500);
  };

  const emailBodyHtml = `
    <div style="font-family: sans-serif; color: #18181b; padding: 20px; max-width: 600px; margin: 0 auto;">
      <h1 style="font-size: 24px; font-weight: bold; margin-bottom: 8px;">${idea.name}</h1>
      <p style="font-size: 16px; color: #52525b; margin-bottom: 24px;">${idea.category} · ${idea.difficulty}</p>
      
      <div style="background-color: #f4f4f5; padding: 20px; border-radius: 8px; margin-bottom: 24px;">
        <p style="font-size: 18px; line-height: 1.6; margin: 0;">${idea.coreIdea}</p>
      </div>

      <h3 style="font-size: 18px; font-weight: bold; border-bottom: 1px solid #e4e4e7; padding-bottom: 8px;">MVP Specs</h3>
      <ul style="color: #52525b; line-height: 1.5;">
        ${idea.mvp.map(m => `<li>${m}</li>`).join('')}
      </ul>

      <h3 style="font-size: 18px; font-weight: bold; border-bottom: 1px solid #e4e4e7; padding-bottom: 8px; margin-top: 24px;">Quick Summary</h3>
      <p style="color: #52525b;">${idea.readmeSummary}</p>
      
      <p style="margin-top: 40px; font-size: 12px; color: #a1a1aa; text-align: center;">
        Sent via DailyIgnite
      </p>
    </div>
  `;

  return (
    <div className="max-w-2xl mx-auto space-y-8 fade-in">
       <Button variant="ghost" size="sm" onClick={() => navigate(-1)} icon={<ArrowLeft size={16} />}>
        Back
      </Button>

      <div className="text-center">
        <h1 className="text-3xl font-serif font-bold mb-2">Deliver to Inbox</h1>
        <p className="text-zinc-500">Get a permanent copy of <strong>{idea.name}</strong> delivered to you.</p>
      </div>

      <div className="bg-white p-8 rounded-xl border border-zinc-200 shadow-sm">
        {status === 'sent' ? (
             <div className="text-center py-12">
                <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Check size={32} />
                </div>
                <h3 className="text-xl font-bold text-zinc-900 mb-2">Sent!</h3>
                <p className="text-zinc-500 mb-6">Check your inbox for your daily spark.</p>
                <Button onClick={() => setStatus('idle')} variant="outline">Send to another address</Button>
            </div>
        ) : (
            <form onSubmit={handleSend} className="space-y-6">
                <div>
                    <label htmlFor="email" className="block text-sm font-medium text-zinc-700 mb-1">Email Address</label>
                    <input 
                        type="email" 
                        id="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="w-full px-4 py-2 rounded-lg border border-zinc-300 focus:ring-2 focus:ring-zinc-900 focus:border-zinc-900 outline-none transition-all"
                    />
                </div>
                <Button 
                    type="submit" 
                    className="w-full" 
                    size="lg"
                    disabled={status === 'sending'}
                    icon={status === 'sending' ? undefined : <Send size={18} />}
                >
                    {status === 'sending' ? 'Sending...' : 'Send Idea'}
                </Button>
                 <p className="text-xs text-zinc-400 text-center">
                    This is a simulation. In a real production app, this would use an SMTP service like SendGrid or AWS SES.
                </p>
            </form>
        )}
      </div>

      {/* Email Preview */}
      <div className="border-t border-zinc-200 pt-8">
        <h3 className="text-sm font-bold text-zinc-400 uppercase tracking-wider mb-4">Email Preview</h3>
        <div className="bg-white border border-zinc-200 rounded-xl overflow-hidden shadow-inner">
            <div className="bg-zinc-100 px-4 py-2 border-b border-zinc-200 flex space-x-2 text-xs text-zinc-500">
                <span>To: {email || 'recipient@example.com'}</span>
                <span>•</span>
                <span>Subject: {EMAIL_SUBJECT_PREFIX} {idea.name}</span>
            </div>
            <div dangerouslySetInnerHTML={{ __html: emailBodyHtml }} />
        </div>
      </div>
    </div>
  );
};
