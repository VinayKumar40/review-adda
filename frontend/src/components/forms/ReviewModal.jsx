import React, { useState } from 'react';
import { X, Star, ShieldCheck, Sparkles, CheckCircle2 } from 'lucide-react';

export default function ReviewModal({ book, isOpen, onClose, onSubmitReview }) {
  const [rating, setRating] = useState(5);
  const [pros, setPros] = useState('');
  const [cons, setCons] = useState('');
  const [content, setContent] = useState('');
  const [verified, setVerified] = useState(true);

  if (!isOpen) return null;

  // Simple dynamic trust score estimation based on content length and pros/cons input
  const estimatedTrustScore = Math.min(98, 80 + (content.length > 100 ? 10 : 5) + (pros ? 4 : 0) + (verified ? 4 : 0));

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!content.trim()) return;

    onSubmitReview({
      rating,
      pros,
      cons,
      content,
      verified,
      simulatedTrustScore: estimatedTrustScore
    });

    // Reset form
    setContent('');
    setPros('');
    setCons('');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fade-in">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-xl w-full p-6 space-y-5 shadow-2xl relative">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-white p-1 rounded-lg hover:bg-slate-800 transition"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div>
          <div className="flex items-center gap-2 text-xs font-bold text-amber-400 uppercase tracking-widest">
            <ShieldCheck className="w-4 h-4" /> Authentic Review Protocol
          </div>
          <h3 className="text-xl font-bold text-white mt-1">Write Review for "{book?.title}"</h3>
          <p className="text-xs text-slate-400 mt-0.5">Your input will be analyzed by the Trust Score AI algorithm before publishing.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          
          {/* Rating Selection */}
          <div>
            <label className="text-xs text-slate-400 font-medium block mb-1">Overall Rating:</label>
            <div className="flex items-center gap-2">
              {Array.from({ length: 5 }).map((_, i) => (
                <button
                  type="button"
                  key={i}
                  onClick={() => setRating(i + 1)}
                  className="p-1 text-slate-600 hover:text-amber-400 transition"
                >
                  <Star className={`w-6 h-6 ${i < rating ? 'fill-amber-400 text-amber-400' : 'text-slate-700'}`} />
                </button>
              ))}
              <span className="text-sm font-bold font-mono text-amber-400 ml-2">{rating}.0 / 5.0</span>
            </div>
          </div>

          {/* Pros & Cons Inputs */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="text-xs text-emerald-400 font-bold block mb-1">Key Strengths (Pros):</label>
              <input
                type="text"
                placeholder="e.g. Masterful pacing, memorable characters"
                value={pros}
                onChange={(e) => setPros(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-amber-500"
              />
            </div>
            <div>
              <label className="text-xs text-rose-400 font-bold block mb-1">Constructive Points (Cons):</label>
              <input
                type="text"
                placeholder="e.g. Slow start in middle chapters"
                value={cons}
                onChange={(e) => setCons(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-amber-500"
              />
            </div>
          </div>

          {/* Review Text Area */}
          <div>
            <label className="text-xs text-slate-400 font-medium block mb-1">Detailed Review Content:</label>
            <textarea
              rows={4}
              placeholder="Share your nuanced, spoil-free analysis of the themes, writing style, and key takeaways..."
              value={content}
              onChange={(e) => setContent(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-xs text-slate-200 focus:outline-none focus:border-amber-500 leading-relaxed"
              required
            />
          </div>

          {/* Verified Reader Receipt Checkbox */}
          <div className="flex items-center justify-between p-3 rounded-xl bg-slate-950 border border-slate-800 text-xs">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={verified}
                onChange={(e) => setVerified(e.target.checked)}
                className="accent-amber-500 rounded"
              />
              <span className="text-slate-300 font-medium flex items-center gap-1">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Verify Physical Ownership / Reading Receipt
              </span>
            </label>
            <span className="text-[10px] text-emerald-400 font-mono font-bold bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
              +{verified ? '5%' : '0%'} Trust Boost
            </span>
          </div>

          {/* Live Trust Score Meter */}
          <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-amber-400" />
              <div>
                <div className="text-xs font-bold text-white">Estimated AI Trust Rating</div>
                <div className="text-[10px] text-slate-400">Calculated live based on length & depth</div>
              </div>
            </div>
            <div className="text-base font-extrabold font-mono text-emerald-400 bg-emerald-950 px-3 py-1 rounded-lg border border-emerald-500/30">
              {estimatedTrustScore}% Trust
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold text-xs rounded-xl transition"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs rounded-xl shadow-md transition flex items-center gap-1.5 cursor-pointer"
            >
              <ShieldCheck className="w-4 h-4" /> Publish Verified Review
            </button>
          </div>

        </form>

      </div>
    </div>
  );
}
