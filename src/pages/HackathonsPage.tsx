import React, { useState } from 'react';
import { useHackHub } from '../context/HackHubContext';
import { Hackathon } from '../types';
import { ArrowRight, Search, Plus } from 'lucide-react';

export const HackathonsPage: React.FC = () => {
  const {
    hackathons,
    setSelectedHackathon,
    setActiveModal,
    teams,
    currentUser
  } = useHackHub();

  const [activeFilter, setActiveFilter] = useState<'ALL' | 'LIVE' | 'UPCOMING' | 'PAST'>('ALL');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const categories = ['All', 'AI & ML', 'Biotechnology', 'Full-Stack', 'Cybersecurity', 'Open Innovation'];

  const getHackathonStatus = (h: Hackathon) => {
    if (h.status) return h.status;
    const now = new Date().getTime();
    const start = new Date(h.start_datetime).getTime();
    const end = new Date(h.end_datetime).getTime();
    if (now >= start && now <= end) return 'LIVE';
    if (now < start) return 'UPCOMING';
    return 'PAST';
  };

  const filteredHackathons = hackathons.filter(hack => {
    const hackStatus = getHackathonStatus(hack);
    if (activeFilter !== 'ALL' && hackStatus !== activeFilter) return false;
    if (selectedCategory !== 'All' && hack.category !== selectedCategory) return false;
    const desc = hack.description_md || hack.tagline || '';
    if (searchQuery.trim() && 
        !hack.title.toLowerCase().includes(searchQuery.toLowerCase()) &&
        !desc.toLowerCase().includes(searchQuery.toLowerCase())) {
      return false;
    }
    return true;
  });

  return (
    <div className="space-y-16 pb-20">
      {/* Page Header */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 pt-12 md:pt-16 space-y-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <span className="bio-counter">02 / DIRECTORY</span>
              <span className="font-mono text-xs text-[#A9A49A]">CAMPUS SPRINT REGISTRY</span>
            </div>
            <h1 className="text-3xl sm:text-5xl font-normal text-[#F5F5DC] tracking-[-0.04em]">
              Hackathons // IAR
            </h1>
            <p className="text-base text-[#A9A49A] max-w-xl font-normal">
              Official hackathons, sprints, and innovation bounties hosted at Institute of Advanced Research.
            </p>
          </div>

          {currentUser && (currentUser.role === 'ORGANIZER' || currentUser.role === 'ADMIN') && (
            <button
              onClick={() => setActiveModal('create-hackathon')}
              className="resend-btn-ghost text-xs self-start md:self-auto"
            >
              <Plus className="w-3.5 h-3.5 text-[#E0442E]" />
              <span>Host New Sprint</span>
            </button>
          )}
        </div>

        {/* Search Bar & Filters */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-4 border-t border-[#292624]">
          {/* Search Box */}
          <div className="relative max-w-md w-full">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#A9A49A]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search hackathons, topics, tags..."
              className="w-full bg-[#050505] border border-[#292624] rounded-[6px] pl-9 pr-4 py-2 text-xs font-mono text-[#F5F5DC] placeholder:text-[#68635B] outline-none focus:border-[#E0442E] transition-colors"
            />
          </div>

          {/* Filter Pills */}
          <div className="flex items-center gap-1.5 border border-[#292624] p-1 rounded-[6px] bg-[#050505]">
            {(['ALL', 'LIVE', 'UPCOMING', 'PAST'] as const).map(f => (
              <button
                key={f}
                onClick={() => setActiveFilter(f)}
                className={`px-3 py-1 rounded-[4px] text-xs font-mono transition-colors ${
                  activeFilter === f
                    ? 'bg-[#0D0D0D] text-[#F5F5DC] border border-[#292624]'
                    : 'text-[#A9A49A] hover:text-[#F5F5DC]'
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        {/* Category Selector */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 rounded-[6px] text-xs font-mono whitespace-nowrap transition-colors ${
                selectedCategory === cat
                  ? 'border border-[#E0442E] text-[#FF5140] bg-[#0D0D0D]'
                  : 'border border-[#292624] text-[#A9A49A] hover:text-[#F5F5DC]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* Trust Bar */}
      <section className="border-y border-[#292624] py-6 bg-[#050505]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs font-mono text-[#A9A49A]">
            <span className="text-[#F5F5DC]">OFFICIAL CAMPUS CLUBS & LABS</span>
            <div className="flex flex-wrap items-center gap-6 text-[#A9A49A]/80">
              <span className="hover:text-[#F5F5DC] transition-colors">IAR ACM STUDENT CHAPTER</span>
              <span>•</span>
              <span className="hover:text-[#F5F5DC] transition-colors">IEEE COMPUTER SOCIETY</span>
              <span>•</span>
              <span className="hover:text-[#F5F5DC] transition-colors">BIOTECH RESEARCH CONSORTIUM</span>
              <span>•</span>
              <span className="hover:text-[#F5F5DC] transition-colors">DEVELOPERS GUILD</span>
            </div>
          </div>
        </div>
      </section>

      {/* Hackathons Cards Grid */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6">
        {filteredHackathons.length === 0 ? (
          <div className="text-center py-16 p-8 rounded-xl border border-[#292624] bg-[#0D0D0D]/60 max-w-lg mx-auto space-y-3">
            <p className="text-base text-[#F5F5DC] font-medium">No Sprints Published Yet</p>
            <p className="text-xs text-[#A9A49A] leading-relaxed">
              There are no active hackathons registered in this category. Faculty and chapter leads can publish new sprints using the console above.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredHackathons.map(hack => {
              const registeredSquads = teams.filter(t => t.hackathon_id === hack.id);
            const hackStatus = getHackathonStatus(hack);
            return (
              <div
                key={hack.id}
                onClick={() => setSelectedHackathon(hack)}
                className="resend-card p-6 flex flex-col justify-between cursor-pointer group hover:border-[#423E3A] transition-colors"
              >
                <div className="space-y-4">
                  {/* Status Row */}
                  <div className="flex items-center justify-between text-xs font-mono">
                    <span className="flex items-center gap-1.5">
                      <span className={`w-2 h-2 rounded-full ${
                        hackStatus === 'LIVE'
                          ? 'bg-[#6FAF7B]'
                          : hackStatus === 'UPCOMING'
                          ? 'bg-[#FF5140]'
                          : 'bg-[#68635B]'
                      }`} />
                      <span className={
                        hackStatus === 'LIVE'
                          ? 'text-[#6FAF7B]'
                          : hackStatus === 'UPCOMING'
                          ? 'text-[#FF5140]'
                          : 'text-[#A9A49A]'
                      }>
                        {hackStatus}
                      </span>
                    </span>

                    <span className="text-[#A9A49A]">{hack.category}</span>
                  </div>

                  <h3 className="text-xl font-medium text-[#F5F5DC] group-hover:text-[#FF5140] transition-colors leading-snug">
                    {hack.title}
                  </h3>

                  <p className="text-xs text-[#A9A49A] line-clamp-2 leading-relaxed">
                    {hack.tagline || hack.description_md}
                  </p>

                  {/* Metadata Chips */}
                  <div className="space-y-2 pt-2 border-t border-[#292624] text-xs font-mono text-[#A9A49A]">
                    <div className="flex items-center justify-between">
                      <span className="text-[#A9A49A]/70">PRIZE POOL:</span>
                      <span className="text-[#F5F5DC] font-medium">{hack.prize_pool}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-[#A9A49A]/70">TEAM CAPACITY:</span>
                      <span className="text-[#F5F5DC]">{hack.min_team_size}–{hack.max_team_size} Members</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-[#A9A49A]/70">DEADLINE:</span>
                      <span className="text-[#E0442E]">{new Date(hack.reg_deadline).toLocaleDateString()}</span>
                    </div>
                  </div>
                </div>

                {/* Bottom Action */}
                <div className="pt-6 mt-6 border-t border-[#292624] flex items-center justify-between text-xs">
                  <span className="font-mono text-[#A9A49A]">
                    {registeredSquads.length} SQUADS ENROLLED
                  </span>
                  <div className="inline-flex items-center gap-1 text-[#F5F5DC] group-hover:text-[#FF5140] transition-colors">
                    <span>View Dossier</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform text-[#E0442E]" />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
        )}
      </section>
    </div>
  );
};
