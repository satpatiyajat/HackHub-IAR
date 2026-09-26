import React, { useState } from 'react';
import { useHackHub } from '../context/HackHubContext';
import { Users, Plus, Search, Filter } from 'lucide-react';

export const MatchmakingPage: React.FC = () => {
  const {
    matchmakingPosts,
    hackathons,
    setSelectedHackathon,
    setActiveModal
  } = useHackHub();

  const [filterType, setFilterType] = useState<'ALL' | 'LOOKING_TEAM' | 'LOOKING_MEMBERS'>('ALL');
  const [skillSearch, setSkillSearch] = useState('');

  const filteredPosts = matchmakingPosts.filter(post => {
    if (filterType !== 'ALL' && post.type !== filterType) return false;
    if (skillSearch.trim()) {
      const q = skillSearch.toLowerCase();
      const hasSkill = post.skills.some(s => s.toLowerCase().includes(q));
      const hasName = post.user_name.toLowerCase().includes(q);
      const hasBio = post.bio.toLowerCase().includes(q);
      if (!hasSkill && !hasName && !hasBio) return false;
    }
    return true;
  });

  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-12 md:py-16 space-y-10">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-[#292624]">
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <span className="bio-counter">03 / TALENT</span>
            <span className="font-mono text-xs text-[#A9A49A]">PEER RADAR DIRECTORY</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-normal text-[#F5F5DC] tracking-[-0.04em]">
            Peer Matchmaking // IAR
          </h1>
          <p className="text-base text-[#A9A49A] max-w-xl font-normal">
            Find complementary teammates, connect with specialized builders, or scout open roles in active student squads.
          </p>
        </div>

        <button
          onClick={() => setActiveModal('post-matchmaking')}
          className="resend-btn-red text-xs self-start sm:self-auto"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>Post Match Profile</span>
        </button>
      </div>

      {/* Filter and Search Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="relative max-w-md w-full">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#A9A49A]" />
          <input
            type="text"
            value={skillSearch}
            onChange={(e) => setSkillSearch(e.target.value)}
            placeholder="Search by skill (React, PyTorch, Rust, Solidity)..."
            className="w-full bg-[#050505] border border-[#292624] rounded-[6px] pl-9 pr-4 py-2 text-xs font-mono text-[#F5F5DC] placeholder:text-[#68635B] outline-none focus:border-[#E0442E] transition-colors"
          />
        </div>

        {/* Type Filter */}
        <div className="flex items-center gap-1.5 border border-[#292624] p-1 rounded-[6px] bg-[#050505]">
          <button
            onClick={() => setFilterType('ALL')}
            className={`px-3 py-1 rounded-[4px] text-xs font-mono transition-colors ${
              filterType === 'ALL'
                ? 'bg-[#0D0D0D] text-[#F5F5DC] border border-[#292624]'
                : 'text-[#A9A49A] hover:text-[#F5F5DC]'
            }`}
          >
            All ({matchmakingPosts.length})
          </button>
          <button
            onClick={() => setFilterType('LOOKING_TEAM')}
            className={`px-3 py-1 rounded-[4px] text-xs font-mono transition-colors ${
              filterType === 'LOOKING_TEAM'
                ? 'bg-[#0D0D0D] text-[#F5F5DC] border border-[#292624]'
                : 'text-[#A9A49A] hover:text-[#F5F5DC]'
            }`}
          >
            Solo Hackers
          </button>
          <button
            onClick={() => setFilterType('LOOKING_MEMBERS')}
            className={`px-3 py-1 rounded-[4px] text-xs font-mono transition-colors ${
              filterType === 'LOOKING_MEMBERS'
                ? 'bg-[#0D0D0D] text-[#F5F5DC] border border-[#292624]'
                : 'text-[#A9A49A] hover:text-[#F5F5DC]'
            }`}
          >
            Squads Recruiting
          </button>
        </div>
      </div>

      {/* Matchmaking Posts Grid */}
      {filteredPosts.length === 0 ? (
        <div className="text-center py-16 p-8 rounded-xl border border-[#292624] bg-[#0D0D0D]/60 max-w-lg mx-auto space-y-3">
          <p className="text-base text-[#F5F5DC] font-medium">No Matchmaking Profiles Active</p>
          <p className="text-xs text-[#A9A49A] leading-relaxed">
            There are currently no peer recruitment profiles listed. Be the first to post your profile and scout teammates!
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredPosts.map(post => (
          <div
            key={post.post_id || post.id}
            className="resend-card p-5 flex flex-col justify-between space-y-4 hover:border-[#423E3A] transition-colors"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <span className="font-medium text-[#F5F5DC]">{post.user_name}</span>
                  <span className={`text-[10px] font-mono px-1.5 py-0.5 rounded border ${
                    post.type === 'LOOKING_TEAM'
                      ? 'border-[#E0442E]/40 text-[#FF5140] bg-[#E0442E]/10'
                      : 'border-[#6FAF7B]/40 text-[#6FAF7B] bg-[#6FAF7B]/10'
                  }`}>
                    {post.type === 'LOOKING_TEAM' ? 'SOLO HACKER' : 'SQUAD RECRUITING'}
                  </span>
                </div>
                <span className="font-mono text-[10px] text-[#A9A49A] truncate max-w-[120px]">
                  {post.hackathon_title}
                </span>
              </div>

              <p className="text-xs text-[#F5F5DC]/90 leading-relaxed">
                "{post.bio}"
              </p>

              <div className="flex flex-wrap gap-1.5">
                {post.skills.map((skill, sIdx) => (
                  <span
                    key={sIdx}
                    className="px-2 py-0.5 rounded-[4px] border border-[#292624] bg-[#0D0D0D] text-[10px] font-mono text-[#A9A49A]"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div className="pt-3 border-t border-[#292624] flex items-center justify-between text-xs">
              <span className="font-mono text-[11px] text-[#A9A49A] truncate">
                {post.user_email}
              </span>
              <button
                onClick={() => {
                  const hack = hackathons.find(h => h.id === post.hackathon_id);
                  if (hack) setSelectedHackathon(hack);
                }}
                className="text-xs font-mono text-[#E0442E] hover:text-[#FF5140] hover:underline"
              >
                Connect &gt;
              </button>
            </div>
          </div>
        ))}
      </div>
      )}
    </div>
  );
};
