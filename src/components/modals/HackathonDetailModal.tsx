import React, { useState } from 'react';
import { useHackHub } from '../../context/HackHubContext';
import {
  X,
  Calendar,
  MapPin,
  Trophy,
  Users,
  ShieldCheck,
  Clock,
  Send,
  PlusCircle,
  KeyRound,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';

export const HackathonDetailModal: React.FC = () => {
  const {
    selectedHackathon,
    setSelectedHackathon,
    setActiveModal,
    setPreselectedHackathonId,
    matchmakingPosts,
    teams,
    currentUser,
    sendInvite
  } = useHackHub();

  const [activeTab, setActiveTab] = useState<'overview' | 'teammates' | 'rules' | 'schedule'>('overview');
  const [skillFilter, setSkillFilter] = useState<string>('All');
  const [typeFilter, setTypeFilter] = useState<'ALL' | 'SOLO' | 'TEAM'>('ALL');

  if (!selectedHackathon) return null;

  const eventTeams = teams.filter(t => t.hackathon_id === selectedHackathon.id);
  const eventPosts = matchmakingPosts.filter(p => p.hackathon_id === selectedHackathon.id);

  const myLeadingTeam = teams.find(
    t => t.hackathon_id === selectedHackathon.id && t.leader_id === currentUser?.id
  );

  const myTeam = teams.find(
    t => t.hackathon_id === selectedHackathon.id && t.members.some(m => m.user_id === currentUser?.id)
  );

  const filteredPosts = eventPosts.filter(post => {
    if (typeFilter === 'SOLO' && post.type !== 'LOOKING_TEAM') return false;
    if (typeFilter === 'TEAM' && post.type !== 'LOOKING_MEMBER') return false;
    if (skillFilter !== 'All' && !post.skills.some(s => s.toLowerCase().includes(skillFilter.toLowerCase()))) return false;
    return true;
  });

  const availableSkills = ['All', 'React', 'Tailwind', 'Python', 'ML', 'UI/UX', 'FastAPI', 'Bioinformatics'];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-[#000000]/85 backdrop-blur-md transition-opacity"
        onClick={() => setSelectedHackathon(null)}
      />

      {/* Modal Dialog: Resend Card (Void Black, Hairline Border #292d30, 16px Radius) */}
      <div className="relative w-full max-w-4xl bg-[#000000] border border-[#292d30] rounded-[16px] overflow-hidden z-10 flex flex-col max-h-[90vh]">
        {/* Terminal Header */}
        <div className="px-6 py-4 border-b border-[#292d30] flex items-center justify-between bg-[#0b0e14]/50 shrink-0">
          <div className="flex items-center gap-3">
            <span className="font-mono text-xs text-[#a1a4a5]">
              event.dossier --id={selectedHackathon.id}
            </span>
            <span className="text-[#292d30]">|</span>
            <span className="font-mono text-xs text-[#9281f7]">
              {selectedHackathon.organizer_club}
            </span>
          </div>
          <button
            onClick={() => setSelectedHackathon(null)}
            className="p-1 rounded-[6px] border border-transparent hover:border-[#292d30] text-[#a1a4a5] hover:text-[#ffffff]"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="overflow-y-auto p-6 space-y-6">
          {/* Header Banner Section */}
          <div className="space-y-3 pb-6 border-b border-[#292d30]">
            <div className="flex flex-wrap items-center gap-3">
              <span className="bio-counter">
                {selectedHackathon.status === 'LIVE' ? (
                  <span className="flex items-center gap-1.5 text-[#3ad389]">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#3ad389] animate-pulse" />
                    LIVE SPRINT
                  </span>
                ) : selectedHackathon.status === 'PAST' ? (
                  <span className="flex items-center gap-1.5 text-[#a1a4a5]">
                    ARCHIVED SPRINT
                  </span>
                ) : (
                  <span className="flex items-center gap-1.5 text-[#70b8ff]">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#70b8ff]" />
                    REGISTRATION OPEN
                  </span>
                )}
              </span>

              <span className="font-mono text-xs text-[#6e727a]">
                VENUE: {selectedHackathon.venue.toUpperCase()}
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-medium tracking-tight text-[#ffffff]">
              {selectedHackathon.title}
            </h1>

            <p className="text-sm text-[#a1a4a5] leading-relaxed max-w-3xl whitespace-pre-line line-clamp-3">
              {selectedHackathon.description_md}
            </p>

            {/* Quick Metrics Bar in Monospace */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-3">
              <div className="p-3 rounded-[6px] border border-[#292d30] bg-[#0b0e14]">
                <div className="text-[10px] font-mono text-[#6e727a] uppercase">Prize Pool</div>
                <div className="text-base font-mono font-medium text-[#ffffff] mt-0.5">
                  {selectedHackathon.prize_pool}
                </div>
              </div>
              <div className="p-3 rounded-[6px] border border-[#292d30] bg-[#0b0e14]">
                <div className="text-[10px] font-mono text-[#6e727a] uppercase">Squad Limit</div>
                <div className="text-base font-mono font-medium text-[#ffffff] mt-0.5">
                  {selectedHackathon.min_team_size}–{selectedHackathon.max_team_size} Members
                </div>
              </div>
              <div className="p-3 rounded-[6px] border border-[#292d30] bg-[#0b0e14]">
                <div className="text-[10px] font-mono text-[#6e727a] uppercase">Category</div>
                <div className="text-sm font-medium text-[#ffffff] mt-0.5 truncate">
                  {selectedHackathon.category}
                </div>
              </div>
              <div className="p-3 rounded-[6px] border border-[#292d30] bg-[#0b0e14]">
                <div className="text-[10px] font-mono text-[#6e727a] uppercase">Cutoff Date</div>
                <div className="text-sm font-mono text-[#9281f7] mt-0.5">
                  {new Date(selectedHackathon.reg_deadline).toLocaleDateString()}
                </div>
              </div>
            </div>
          </div>

          {/* User's Team Status Banner */}
          {myTeam ? (
            <div className="p-4 rounded-[6px] border border-[#292d30] bg-[#0b0e14] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#3ad389]" />
                  <span className="text-xs font-mono text-[#a1a4a5]">YOU ARE REGISTERED IN:</span>
                  <span className="text-xs font-semibold text-[#ffffff]">{myTeam.team_name}</span>
                </div>
                <div className="text-xs text-[#a1a4a5]">
                  Join Code: <code className="font-mono text-[#9281f7] text-sm font-medium">{myTeam.join_code}</code>
                  {' • '}
                  <span>Roster: {myTeam.members.length}/{selectedHackathon.max_team_size}</span>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <span className={`text-[11px] font-mono px-2 py-0.5 rounded-[4px] border ${
                  myTeam.status === 'ELIGIBLE'
                    ? 'border-[#3ad389]/30 text-[#3ad389]'
                    : 'border-[#ffca16]/30 text-[#ffca16]'
                }`}>
                  STATUS: {myTeam.status}
                </span>
              </div>
            </div>
          ) : (
            <div className="flex flex-wrap items-center gap-3">
              <button
                onClick={() => {
                  setPreselectedHackathonId(selectedHackathon.id);
                  setActiveModal('create-team');
                }}
                className="resend-btn-white text-xs"
              >
                <span>Create Squad</span>
              </button>
              <button
                onClick={() => setActiveModal('join-code')}
                className="resend-btn-ghost text-xs"
              >
                <KeyRound className="w-3.5 h-3.5 text-[#9281f7]" />
                <span>Enter Join Code (IARXXXX)</span>
              </button>
            </div>
          )}

          {/* Navigation Tabs */}
          <div className="flex items-center gap-2 border-b border-[#292d30] pb-2 text-xs font-mono">
            <button
              onClick={() => setActiveTab('overview')}
              className={`px-3 py-1.5 rounded-[6px] transition-colors ${
                activeTab === 'overview'
                  ? 'bg-[#14171a] text-[#ffffff]'
                  : 'text-[#a1a4a5] hover:text-[#ffffff]'
              }`}
            >
              Overview & Tracks
            </button>
            <button
              onClick={() => setActiveTab('teammates')}
              className={`px-3 py-1.5 rounded-[6px] transition-colors flex items-center gap-1.5 ${
                activeTab === 'teammates'
                  ? 'bg-[#14171a] text-[#ffffff]'
                  : 'text-[#a1a4a5] hover:text-[#ffffff]'
              }`}
            >
              <span>Matchmaking Radar</span>
              <span className="text-[10px] px-1 rounded bg-[#292d30] text-[#a1a4a5]">
                {eventPosts.length}
              </span>
            </button>
            <button
              onClick={() => setActiveTab('schedule')}
              className={`px-3 py-1.5 rounded-[6px] transition-colors ${
                activeTab === 'schedule'
                  ? 'bg-[#14171a] text-[#ffffff]'
                  : 'text-[#a1a4a5] hover:text-[#ffffff]'
              }`}
            >
              Schedule
            </button>
            <button
              onClick={() => setActiveTab('rules')}
              className={`px-3 py-1.5 rounded-[6px] transition-colors ${
                activeTab === 'rules'
                  ? 'bg-[#14171a] text-[#ffffff]'
                  : 'text-[#a1a4a5] hover:text-[#ffffff]'
              }`}
            >
              University Rules
            </button>
          </div>

          {/* Tab 1: Overview */}
          {activeTab === 'overview' && (
            <div className="space-y-6">
              <div className="space-y-3">
                <h3 className="text-sm font-semibold uppercase tracking-wider text-[#a1a4a5] font-mono">
                  Challenge Tracks & Focus Areas
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {(selectedHackathon.tracks || selectedHackathon.tags || []).map((track: string, i: number) => (
                    <div
                      key={i}
                      className="p-4 rounded-[6px] border border-[#292d30] bg-[#000000] space-y-1 hover:border-[#45494d] transition-colors"
                    >
                      <div className="font-mono text-[11px] text-[#9281f7]">TRACK 0{i + 1}</div>
                      <div className="text-sm font-medium text-[#ffffff]">{track}</div>
                      <div className="text-xs text-[#a1a4a5]">
                        Interdisciplinary campus teams eligible for track-specific mentorship and lab access.
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Registered Teams Summary */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-semibold uppercase tracking-wider text-[#a1a4a5] font-mono">
                    Registered Squads ({eventTeams.length})
                  </h3>
                  <span className="font-mono text-xs text-[#6e727a]">INSTITUTIONAL ROSTER</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {eventTeams.map(t => (
                    <div
                      key={t.team_id}
                      className="p-3 rounded-[6px] border border-[#292d30] bg-[#0b0e14] flex items-center justify-between text-xs"
                    >
                      <div className="space-y-0.5">
                        <div className="font-medium text-[#ffffff]">{t.team_name}</div>
                        <div className="text-[11px] text-[#a1a4a5]">Lead: {t.leader_name}</div>
                      </div>
                      <div className="text-right">
                        <span className="font-mono text-[#9281f7]">{t.members.length}/{selectedHackathon.max_team_size}</span>
                        <div className="text-[10px] text-[#6e727a] font-mono">{t.status || 'ELIGIBLE'}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Tab 2: Matchmaking Radar */}
          {activeTab === 'teammates' && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  {['ALL', 'SOLO', 'TEAM'].map(f => (
                    <button
                      key={f}
                      onClick={() => setTypeFilter(f as any)}
                      className={`px-2.5 py-1 rounded-[6px] text-xs font-mono transition-colors ${
                        typeFilter === f
                          ? 'border border-[#ffffff] text-[#ffffff]'
                          : 'border border-[#292d30] text-[#a1a4a5] hover:text-[#ffffff]'
                      }`}
                    >
                      {f}
                    </button>
                  ))}
                </div>

                <button
                  onClick={() => {
                    setPreselectedHackathonId(selectedHackathon.id);
                    setActiveModal('post-matchmaking');
                  }}
                  className="resend-btn-ghost text-xs"
                >
                  <PlusCircle className="w-3.5 h-3.5 text-[#9281f7]" />
                  <span>Post Match Profile</span>
                </button>
              </div>

              {/* Posts Grid */}
              <div className="space-y-3">
                {filteredPosts.map(post => (
                  <div
                    key={post.post_id || post.id}
                    className="p-4 rounded-[6px] border border-[#292d30] bg-[#000000] hover:border-[#45494d] transition-colors space-y-3"
                  >
                    <div className="flex items-start justify-between">
                      <div className="space-y-0.5">
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-medium text-[#ffffff]">{post.user_name}</span>
                          <span className="text-[10px] font-mono px-2 py-0.5 rounded-[4px] border border-[#292d30] text-[#9281f7]">
                            {post.type === 'LOOKING_TEAM' ? 'SOLO HACKER' : 'SQUAD RECRUITING'}
                          </span>
                        </div>
                        <p className="text-xs text-[#a1a4a5]">{post.user_email}</p>
                      </div>

                      {myLeadingTeam && post.type === 'LOOKING_TEAM' && (
                        <button
                          onClick={() => sendInvite(myLeadingTeam.team_id, post.user_id)}
                          className="resend-btn-ghost text-xs py-1 px-2.5"
                        >
                          <Send className="w-3 h-3 text-[#9281f7]" />
                          <span>Invite</span>
                        </button>
                      )}
                    </div>

                    <p className="text-xs text-[#f0f0f0] leading-relaxed">
                      "{post.bio}"
                    </p>

                    <div className="flex flex-wrap gap-1.5">
                      {post.skills.map((skill, sIdx) => (
                        <span
                          key={sIdx}
                          className="px-2 py-0.5 rounded-[4px] border border-[#292d30] bg-[#0b0e14] text-[11px] font-mono text-[#a1a4a5]"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Tab 3: Schedule */}
          {activeTab === 'schedule' && (
            <div className="space-y-3">
              <h3 className="text-sm font-semibold uppercase tracking-wider text-[#a1a4a5] font-mono">
                Event Timeline
              </h3>
              <div className="space-y-3">
                {selectedHackathon.schedule.map((item, idx) => (
                  <div
                    key={idx}
                    className="p-3.5 rounded-[6px] border border-[#292d30] bg-[#000000] flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                  >
                    <div className="flex items-center gap-3">
                      <span className="bio-counter">0{idx + 1}</span>
                      <span className="text-sm font-medium text-[#ffffff]">{item.title}</span>
                    </div>
                    <span className="font-mono text-xs text-[#9281f7]">{item.time}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Tab 4: Rules */}
          {activeTab === 'rules' && (
            <div className="space-y-4 text-xs text-[#a1a4a5] leading-relaxed">
              <div className="p-4 rounded-[6px] border border-[#292d30] bg-[#0b0e14] space-y-2">
                <div className="font-mono text-xs text-[#ffffff] font-medium">FR-3.2: ONE-TEAM INTEGRITY RULE</div>
                <p>
                  A student is strictly prohibited from participating in more than one team for the same hackathon. Submitting join codes for an additional team while already enrolled will result in atomic database rejection.
                </p>
              </div>

              <div className="p-4 rounded-[6px] border border-[#292d30] bg-[#0b0e14] space-y-2">
                <div className="font-mono text-xs text-[#ffffff] font-medium">CAPACITY CONSTRAINTS</div>
                <p>
                  Teams must strictly have between <strong className="text-[#ffffff]">{selectedHackathon.min_team_size} and {selectedHackathon.max_team_size} members</strong>. Incomplete squads at registration cutoff are automatically marked ineligible.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
