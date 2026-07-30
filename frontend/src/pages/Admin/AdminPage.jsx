import React, { useState } from 'react';
import { Settings, ShieldCheck, AlertTriangle, Check, Trash2, Users, BookOpen, BarChart3 } from 'lucide-react';
import { FLAGGED_REVIEWS } from '../../constants/mockData';

export default function AdminPage() {
  const [flaggedList, setFlaggedList] = useState(FLAGGED_REVIEWS);

  const handleResolve = (id, action) => {
    setFlaggedList(flaggedList.filter(item => item.id !== id));
  };

  return (
    <div className="space-y-8">
      
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-rose-950/40 via-slate-900 to-slate-900 border border-rose-500/30 rounded-2xl p-6 md:p-8 space-y-2">
        <div className="flex items-center gap-2 text-rose-400 text-xs font-bold uppercase tracking-widest">
          <Settings className="w-4 h-4" /> Platform Admin & Moderation Protocol
        </div>
        <h2 className="text-3xl font-black text-white">Trust Engine Governance & Moderation</h2>
        <p className="text-slate-300 text-sm max-w-2xl">Manage quarantined reviews, inspect AI bot detection logs, and monitor ecosystem credibility metrics.</p>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-1">
          <div className="text-xs text-slate-400 flex items-center justify-between">
            <span>Total Readers</span>
            <Users className="w-4 h-4 text-blue-400" />
          </div>
          <div className="text-2xl font-black text-white font-mono">3,410</div>
          <div className="text-[10px] text-emerald-400">+12% this month</div>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-1">
          <div className="text-xs text-slate-400 flex items-center justify-between">
            <span>Catalog Books</span>
            <BookOpen className="w-4 h-4 text-amber-400" />
          </div>
          <div className="text-2xl font-black text-white font-mono">1,228</div>
          <div className="text-[10px] text-slate-400">Indexed ISBNs</div>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-1">
          <div className="text-xs text-slate-400 flex items-center justify-between">
            <span>Verified Reviews</span>
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="text-2xl font-black text-white font-mono">9,540</div>
          <div className="text-[10px] text-emerald-400">96.2% Avg Trust Score</div>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-1">
          <div className="text-xs text-slate-400 flex items-center justify-between">
            <span>Spam Block Rate</span>
            <BarChart3 className="w-4 h-4 text-purple-400" />
          </div>
          <div className="text-2xl font-black text-white font-mono">99.4%</div>
          <div className="text-[10px] text-slate-400">0 paid ads allowed</div>
        </div>
      </div>

      {/* Quarantined Reviews Moderation Queue */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4">
        <div className="flex justify-between items-center">
          <h3 className="text-lg font-bold text-white flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-rose-400" /> Flagged Reviews Moderation Queue ({flaggedList.length})
          </h3>
          <span className="text-xs text-slate-400">AI Confidence Filter &gt; 90%</span>
        </div>

        {flaggedList.length === 0 ? (
          <div className="p-8 text-center text-xs text-emerald-400 bg-slate-950 border border-slate-800 rounded-xl">
            ✅ Queue clear! All published community reviews satisfy trust standards.
          </div>
        ) : (
          <div className="space-y-3">
            {flaggedList.map(item => (
              <div key={item.id} className="p-4 rounded-xl bg-slate-950 border border-slate-800 flex flex-wrap items-center justify-between gap-4">
                <div className="space-y-1 max-w-xl">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-bold text-white">{item.bookTitle}</span>
                    <span className="text-xs text-slate-400 font-mono">Submitted by: {item.submittedBy}</span>
                    <span className="text-[10px] bg-rose-500/10 text-rose-400 px-2 py-0.5 rounded border border-rose-500/30 font-bold">
                      {item.status}
                    </span>
                  </div>
                  <p className="text-xs text-slate-300">{item.reason}</p>
                  <div className="text-[10px] text-slate-500 font-mono">AI Assessment: {item.confidence} • {item.date}</div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handleResolve(item.id, 'approve')}
                    className="px-3 py-1.5 bg-emerald-500/20 text-emerald-300 hover:bg-emerald-500 hover:text-slate-950 text-xs font-bold rounded-lg transition flex items-center gap-1 cursor-pointer"
                  >
                    <Check className="w-3.5 h-3.5" /> Force Publish
                  </button>
                  <button
                    onClick={() => handleResolve(item.id, 'delete')}
                    className="px-3 py-1.5 bg-rose-500/20 text-rose-300 hover:bg-rose-500 hover:text-white text-xs font-bold rounded-lg transition flex items-center gap-1 cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" /> Permanent Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

    </div>
  );
}
