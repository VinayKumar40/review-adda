import React from 'react';
import { ShieldCheck, Star, ThumbsUp, CheckCircle2 } from 'lucide-react';

export default function ReviewCard({ review, onVoteHelpful }) {
  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-4 hover:border-slate-700 transition">
      
      {/* Reviewer Header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <img src={review.authorAvatar} alt={review.authorName} className="w-10 h-10 rounded-full object-cover border border-amber-400/50" />
          <div>
            <div className="flex items-center gap-2">
              <span className="text-sm font-bold text-white">{review.authorName}</span>
              {review.verifiedReader && (
                <span className="flex items-center gap-1 text-[10px] bg-emerald-500/10 text-emerald-400 px-2 py-0.5 rounded border border-emerald-500/30 font-semibold">
                  <CheckCircle2 className="w-3 h-3" /> Verified Reader
                </span>
              )}
            </div>
            <div className="text-xs text-slate-400">{review.authorLevel} • {review.date}</div>
          </div>
        </div>

        {/* Rating & Trust Badge */}
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star
                key={i}
                className={`w-4 h-4 ${i < review.rating ? 'fill-amber-400 text-amber-400' : 'text-slate-700'}`}
              />
            ))}
          </div>
          <div className="px-2.5 py-1 rounded-lg bg-emerald-950/60 border border-emerald-500/30 text-emerald-400 font-mono text-xs font-bold flex items-center gap-1">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>{review.trustScore}% Trust</span>
          </div>
        </div>
      </div>

      {/* Pros & Cons */}
      {(review.pros || review.cons) && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
          {review.pros && (
            <div className="p-2.5 rounded-xl bg-emerald-950/30 border border-emerald-500/20 text-emerald-300">
              <strong className="block text-[10px] uppercase text-emerald-400 mb-0.5">Pros:</strong>
              {review.pros}
            </div>
          )}
          {review.cons && (
            <div className="p-2.5 rounded-xl bg-rose-950/30 border border-rose-500/20 text-rose-300">
              <strong className="block text-[10px] uppercase text-rose-400 mb-0.5">Cons:</strong>
              {review.cons}
            </div>
          )}
        </div>
      )}

      {/* Review Content */}
      <p className="text-sm text-slate-200 leading-relaxed font-sans">
        {review.content}
      </p>

      {/* Trust Breakdown Telemetry */}
      {review.breakdown && (
        <div className="pt-3 border-t border-slate-800/80 flex flex-wrap items-center justify-between gap-3 text-[11px] text-slate-400 font-mono">
          <div className="flex items-center gap-3">
            <span>Originality: <strong className="text-slate-200">{review.breakdown.originality}%</strong></span>
            <span>Depth: <strong className="text-slate-200">{review.breakdown.depth}%</strong></span>
            <span>Reputation: <strong className="text-slate-200">{review.breakdown.reputation}%</strong></span>
          </div>

          <button
            onClick={() => onVoteHelpful(review.id)}
            className="flex items-center gap-1.5 px-3 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 transition text-xs font-semibold cursor-pointer"
          >
            <ThumbsUp className="w-3.5 h-3.5 text-amber-400" /> Helpful ({review.helpfulVotes})
          </button>
        </div>
      )}
    </div>
  );
}
