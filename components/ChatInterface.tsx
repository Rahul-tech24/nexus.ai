'use client';

import { useState } from 'react';
import { askNexus } from '../actions/chat.action';

export default function ChatInterface() {
  const [question, setQuestion] = useState('');
  const [answer, setAnswer] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  async function handleAsk(e: React.FormEvent) {
    e.preventDefault();
    if (!question.trim()) return;

    setIsLoading(true);
    setAnswer(null);

    try {
      // In a real app, you'd pull the actual userId from your session
      const fakeUserId = "user-123"; 
      const result = await askNexus(fakeUserId, question);
      
      if (result.error) {
        setAnswer("Error: " + result.error);
      } else {
        setAnswer(result.answer || "No relevant memories found.");
      }
    } catch (err) {
      setAnswer("Failed to connect to Nexus.");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6 mt-8 shadow-xl max-w-2xl mx-auto">
      <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
        <span>MindLink Chat</span>
        <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></span>
      </h3>

      <form onSubmit={handleAsk} className="flex gap-2 mb-6">
        <input 
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          placeholder="Ask your memory: 'Why have I been stressed lately?'"
          className="flex-1 bg-gray-950 border border-gray-800 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:ring-2 focus:ring-blue-500/50"
        />
        <button 
          disabled={isLoading}
          className="px-6 py-2 bg-blue-600 hover:bg-blue-500 text-white text-sm font-medium rounded-xl transition-all disabled:opacity-50"
        >
          {isLoading ? 'Thinking...' : 'Ask'}
        </button>
      </form>

      {answer && (
        <div className="bg-gray-950 p-4 rounded-xl border border-blue-900/30 text-gray-300 text-sm leading-relaxed animate-in fade-in duration-500">
          <p className="font-semibold text-blue-400 mb-2">Nexus OS:</p>
          {answer}
        </div>
      )}
    </div>
  );
}