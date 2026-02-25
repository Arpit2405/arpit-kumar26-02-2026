import React, { useState } from 'react';
import { Sparkles, Send, RefreshCw, PenTool } from 'lucide-react';
import { WishTone, WishRequest } from '../types';
import { generateWeddingWish } from '../services/geminiService';

export const WishGenerator: React.FC = () => {
  const [step, setStep] = useState<1 | 2>(1);
  const [loading, setLoading] = useState(false);
  const [wish, setWish] = useState<string>("");
  const [request, setRequest] = useState<WishRequest>({
    guestName: '',
    relationship: 'Friend',
    tone: WishTone.HEARTFELT
  });

  const handleGenerate = async () => {
    if (!request.guestName) return;
    setLoading(true);
    const generatedWish = await generateWeddingWish(request);
    setWish(generatedWish);
    setLoading(false);
    setStep(2);
  };

  const reset = () => {
    setWish("");
    setStep(1);
  };

  return (
    <div className="bg-slate-900/50 border border-yellow-600/30 p-6 rounded-lg shadow-xl backdrop-blur-sm max-w-md w-full mx-auto my-8">
      <div className="flex items-center gap-2 mb-4 border-b border-yellow-600/20 pb-2">
        <Sparkles className="text-yellow-400" size={20} />
        <h3 className="text-xl font-serif text-yellow-100">AI Guestbook Assistant</h3>
      </div>

      {step === 1 ? (
        <div className="space-y-4">
          <p className="text-slate-300 text-sm">Writer's block? Let our AI draft a heartfelt message for you.</p>
          
          <div>
            <label className="block text-yellow-200/70 text-xs uppercase tracking-wider mb-1">Your Name</label>
            <input 
              type="text" 
              value={request.guestName}
              onChange={(e) => setRequest({...request, guestName: e.target.value})}
              className="w-full bg-slate-800 border border-slate-700 rounded p-2 text-slate-100 focus:border-yellow-500 focus:outline-none transition-colors"
              placeholder="e.g. John Doe"
            />
          </div>

          <div>
            <label className="block text-yellow-200/70 text-xs uppercase tracking-wider mb-1">Relationship</label>
            <select 
              value={request.relationship}
              onChange={(e) => setRequest({...request, relationship: e.target.value})}
              className="w-full bg-slate-800 border border-slate-700 rounded p-2 text-slate-100 focus:border-yellow-500 focus:outline-none"
            >
              <option value="Friend">Friend</option>
              <option value="Family Member">Family Member</option>
              <option value="Colleague">Colleague</option>
              <option value="Childhood Friend">Childhood Friend</option>
            </select>
          </div>

          <div>
            <label className="block text-yellow-200/70 text-xs uppercase tracking-wider mb-1">Tone</label>
            <div className="grid grid-cols-2 gap-2">
              {Object.values(WishTone).map((tone) => (
                <button
                  key={tone}
                  onClick={() => setRequest({...request, tone})}
                  className={`p-2 text-sm rounded border transition-all ${request.tone === tone ? 'bg-yellow-900/40 border-yellow-500 text-yellow-200' : 'bg-slate-800 border-slate-700 text-slate-400 hover:bg-slate-700'}`}
                >
                  {tone}
                </button>
              ))}
            </div>
          </div>

          <button
            onClick={handleGenerate}
            disabled={!request.guestName || loading}
            className="w-full bg-gradient-to-r from-yellow-700 to-yellow-600 hover:from-yellow-600 hover:to-yellow-500 text-white font-serif py-3 px-4 rounded shadow-lg flex items-center justify-center gap-2 transition-all disabled:opacity-50 disabled:cursor-not-allowed mt-4"
          >
            {loading ? <RefreshCw className="animate-spin" size={18} /> : <PenTool size={18} />}
            {loading ? "Drafting..." : "Generate Wish"}
          </button>
        </div>
      ) : (
        <div className="space-y-4 animate-fadeIn">
          <div className="bg-white/5 p-4 rounded-lg italic font-serif text-yellow-100 border-l-4 border-yellow-500">
            "{wish}"
          </div>
          <div className="flex gap-2">
            <button
              onClick={reset}
              className="flex-1 bg-slate-800 hover:bg-slate-700 text-slate-300 py-2 rounded border border-slate-700 transition-colors flex items-center justify-center gap-2"
            >
              <RefreshCw size={16} /> Try Again
            </button>
            <button
              onClick={() => {
                alert("Copied to clipboard!");
                navigator.clipboard.writeText(wish);
              }}
              className="flex-1 bg-yellow-700 hover:bg-yellow-600 text-white py-2 rounded border border-yellow-600 transition-colors flex items-center justify-center gap-2"
            >
              <Send size={16} /> Copy
            </button>
          </div>
        </div>
      )}
    </div>
  );
};