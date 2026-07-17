'use client';

import { useState } from 'react';
import { createJournalEntry } from '../actions/journal.actions';

export default function JournalForm() {
  const [content, setContent] = useState('');
  const [moodScore, setMoodScore] = useState(5);
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!content.trim()) return;

    setStatus('loading');
    setErrorMessage('');

    try {
      // Fake User ID for testing until we add authentication
      const fakeUserId = "user-123"; 
      
      const result = await createJournalEntry(fakeUserId, content, moodScore);

      if (result.success) {
        setStatus('success');
        setContent('');
        setMoodScore(5);
        
        // Reset success message after 3 seconds
        setTimeout(() => setStatus('idle'), 3000);
      } else {
        setStatus('error');
        setErrorMessage(result.error || 'Failed to save memory.');
      }
    } catch (error) {
      setStatus('error');
      setErrorMessage('An unexpected error occurred.');
    }
  }

  return (
    <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6 md:p-8 max-w-2xl mx-auto shadow-xl">
      <div className="mb-6">
        <h2 className="text-xl font-bold text-white tracking-tight">Daily Download</h2>
        <p className="text-sm text-gray-400 mt-1">
          Write your thoughts. We will convert them into 1,536-dimensional mathematics.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Mood Slider */}
        <div className="space-y-3 bg-gray-950/50 p-4 rounded-xl border border-gray-800/80">
          <div className="flex justify-between items-center text-sm">
            <label className="font-medium text-gray-300">Energy / Mood Score</label>
            <span className="font-mono text-blue-400 font-bold">{moodScore} / 10</span>
          </div>
          <input 
            type="range" 
            min="1" 
            max="10" 
            value={moodScore}
            onChange={(e) => setMoodScore(parseInt(e.target.value))}
            className="w-full accent-blue-500 bg-gray-800 rounded-lg appearance-none h-2 cursor-pointer"
          />
          <div className="flex justify-between text-xs text-gray-500 font-medium">
            <span>Burned Out (1)</span>
            <span>Unstoppable (10)</span>
          </div>
        </div>

        {/* Text Area */}
        <div>
          <textarea 
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="What's on your mind today? (e.g., 'Work was exhausting because Amit gave me another project...')"
            className="w-full h-40 bg-gray-950 border border-gray-800 rounded-xl p-4 text-gray-100 placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-all resize-none text-sm leading-relaxed"
            required
          />
        </div>

        {/* Submit Button & Status */}
        <div className="flex items-center justify-between pt-2">
          <div className="text-sm">
            {status === 'success' && (
              <span className="text-emerald-400 font-medium animate-pulse flex items-center space-x-1.5">
                <span>✓</span>
                <span>Memory synchronized.</span>
              </span>
            )}
            {status === 'error' && (
              <span className="text-red-400 font-medium">{errorMessage}</span>
            )}
          </div>
          
          <button 
            type="submit" 
            disabled={status === 'loading' || !content.trim()}
            className="px-6 py-2.5 bg-blue-600 hover:bg-blue-500 disabled:bg-blue-600/40 text-white text-sm font-medium rounded-xl transition-all flex items-center space-x-2 shadow-lg shadow-blue-600/20"
          >
            {status === 'loading' ? (
              <>
                <svg className="animate-spin h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                <span>Translating...</span>
              </>
            ) : (
              <span>Save Memory</span>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}