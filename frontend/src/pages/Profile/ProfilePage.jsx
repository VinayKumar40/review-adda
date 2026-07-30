import React from 'react';
import { User, ShieldCheck, Award, BookOpen, ThumbsUp, Star } from 'lucide-react';
import ReviewCard from '../../components/cards/ReviewCard';

export default function ProfilePage({ userProfile, reviews, onVoteHelpful }) {
  const userReviews = reviews.filter(r => r.authorName === userProfile.name);
  const xpPercentage = Math.round((userProfile.reputationPoints / userProfile.nextLevelPoints) * 100);

  return (
    <div className="space-y-8">
      
      {/* Profile Header */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 md:p-8 flex flex-col md:flex-row items-center md:items-start gap-6 relative overflow-hidden">
        <img
          src={userProfile.avatar}
          alt={userProfile.name}
          className="w-24 h-24 rounded-2xl object-cover border-2 border-amber-400 shadow-xl"
        />

        <div className="flex-1 text-center md:text-left space-y-3">
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-2">
            <h2 className="text-2xl font-black text-white">{userProfile.name}</h2>
            <span className="text-xs text-amber-400 font-mono font-bold bg-amber-500/10 px-2.5 py-0.5 rounded-full border border-amber-500/30">
              {userProfile.handle}
            </span>
            <span className="text-xs bg-emerald-500/10 text-emerald-400 font-bold px-2.5 py-0.5 rounded-full border border-emerald-500/30 flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5" /> Level {userProfile.level} {userProfile.title}
            </span>
          </div>

          {/* XP Progress Bar */}
          <div className="max-w-md space-y-1">
            <div className="flex justify-between text-xs text-slate-400">
              <span>Reputation XP: <strong className="text-amber-400 font-mono">{userProfile.reputationPoints} XP</strong></span>
              <span>Next Level: {userProfile.nextLevelPoints} XP</span>
            </div>
            <div className="w-full bg-slate-950 h-3 rounded-full overflow-hidden border border-slate-800">
              <div
                className="bg-gradient-to-r from-amber-500 to-orange-500 h-full transition-all duration-500"
                style={{ width: `${xpPercentage}%` }}
              />
            </div>
          </div>

          {/* Badges */}
          <div className="pt-2 flex flex-wrap justify-center md:justify-start gap-2">
            {userProfile.badges.map((b, i) => (
              <span key={i} className="text-xs bg-slate-800 text-slate-200 px-3 py-1 rounded-xl border border-slate-700 font-medium flex items-center gap-1">
                <Award className="w-3.5 h-3.5 text-amber-400" /> {b}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Stats Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 text-center space-y-1">
          <BookOpen className="w-6 h-6 text-amber-400 mx-auto" />
          <div className="text-2xl font-black text-white font-mono">{userProfile.booksRead}</div>
          <div className="text-xs text-slate-400">Books Completed</div>
        </div>
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 text-center space-y-1">
          <Star className="w-6 h-6 text-emerald-400 mx-auto" />
          <div className="text-2xl font-black text-white font-mono">{userProfile.reviewsWritten}</div>
          <div className="text-xs text-slate-400">Verified Reviews Written</div>
        </div>
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 text-center space-y-1">
          <ThumbsUp className="w-6 h-6 text-blue-400 mx-auto" />
          <div className="text-2xl font-black text-white font-mono">{userProfile.helpfulVotesReceived}</div>
          <div className="text-xs text-slate-400">Helpful Community Votes</div>
        </div>
      </div>

      {/* Published Reviews History */}
      <div className="space-y-4">
        <h3 className="text-xl font-bold text-white flex items-center gap-2">
          <ShieldCheck className="w-5 h-5 text-amber-400" /> My Published Reviews ({userReviews.length})
        </h3>
        {userReviews.length === 0 ? (
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8 text-center text-xs text-slate-400">
            No published reviews yet. Inspect a book to write your first verified review!
          </div>
        ) : (
          <div className="space-y-4">
            {userReviews.map(review => (
              <ReviewCard key={review.id} review={review} onVoteHelpful={onVoteHelpful} />
            ))}
          </div>
        )}
      </div>

    </div>
  );
}
