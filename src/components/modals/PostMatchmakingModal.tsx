import React, { useState } from 'react';
import { useHackHub } from '../../context/HackHubContext';
import {
  Users,
  X,
  ArrowRight,
  ShieldCheck,
  Lock,
  AlertCircle
} from 'lucide-react';

export const PostMatchmakingModal: React.FC = () => {
  const {
    activeModal,
    setActiveModal,
    postMatchmaking,
    hackathons,
    preselectedHackathonId,
    currentUser,
    teams,
    signInWithGoogle
  } = useHackHub();

  const [type, setType] = useState<'LOOKING_TEAM' | 'LOOKING_MEMBER'>('LOOKING_TEAM');
  const [hackathonId, setHackathonId] = useState(preselectedHackathonId || hackathons[0]?.id || '');
  const [selectedSkills, setSelectedSkills] = useState<string[]>(['React', 'Tailwind CSS']);
  const [bio, setBio] = useState('');
  const [teamId, setTeamId] = useState('');
  const [error, setError] = useState<string | null>(null);

  if (activeModal !== 'post-matchmaking') return null;

  const currentHackathon = hackathons.find(h => h.id === hackathonId) || hackathons[0];
  const myTeams = teams.filter(t => t.hackathon_id === hackathonId && t.leader_id === currentUser?.id);

  const availableSkillOptions = [
    'React', 'Tailwind CSS', 'TypeScript', 'Node.js', 'Python',
    'PyTorch', 'FastAPI', 'UI/UX (Figma)', 'Bioinformatics',
    'Cybersecurity / CTF', 'Docker / DevOps', 'Next.js', 'PostgreSQL'
  ];

  const toggleSkill = (skill: string) => {
    if (selectedSkills.includes(skill)) {
      setSelectedSkills(prev => prev.filter(s => s !== skill));
    } else {
      setSelectedSkills(prev => [...prev, skill]);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentUser) {
      setError('Authentication required. Please sign in with your @iar.ac.in account.');
      return;
    }
    if (!bio.trim()) {
      setError('Please provide a short pitch or description.');
      return;
    }

    const matchedTeam = teams.find(t => t.team_id === teamId);

    postMatchmaking({
      hackathon_id: hackathonId || currentHackathon?.id || 'campus-open',
      hackathon_title: currentHackathon?.title || 'Open Campus Hackathon',
      user_id: currentUser.id,
      user_name: currentUser.full_name,
      user_email: currentUser.email,
      department: currentUser.department || 'Engineering',
      year: currentUser.year || 2,
      type,
      skills: selectedSkills,
      bio: bio.trim(),
      team_id: type === 'LOOKING_MEMBER' ? teamId : undefined,
      team_name: type === 'LOOKING_MEMBER' ? matchedTeam?.team_name : undefined
    });

    setActiveModal(null);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-[#050505]/80 backdrop-blur-md transition-opacity"
        onClick={() => setActiveModal(null)}
      />

      {/* Modal Dialog: Resend Card Specs */}
      <div className="relative w-full max-w-lg bg-[#050505] border border-[#292624] rounded-[16px] overflow-hidden z-10 shadow-2xl">
        {/* Terminal Header */}
        <div className="px-6 py-4 border-b border-[#292624] flex items-center justify-between bg-[#0D0D0D]/70">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#E0442E]" />
            <span className="font-mono text-xs text-[#A9A49A]">
              radar.post_profile --network=IAR
            </span>
          </div>
          <button
            onClick={() => setActiveModal(null)}
            className="p-1 rounded-[6px] border border-transparent hover:border-[#292624] text-[#A9A49A] hover:text-[#F5F5DC] transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* 1. NOT SIGNED IN STATE */}
        {!currentUser ? (
          <div className="p-6 space-y-6">
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-xs font-mono text-[#E0442E]">
                <Lock className="w-3.5 h-3.5" />
                AUTHENTICATION REQUIRED
              </div>
              <h2 className="text-xl font-medium tracking-tight text-[#F5F5DC]">
                Sign In to Post Matchmaking Profile
              </h2>
              <p className="text-xs text-[#A9A49A] leading-relaxed">
                Peer matchmaking requires a verified campus profile so squads can review your skills and send official invites.
              </p>
            </div>

            <div className="p-4 rounded-[10px] border border-[#292624] bg-[#0D0D0D] space-y-3">
              <button
                type="button"
                onClick={async () => {
                  const res = await signInWithGoogle();
                  if (!res.success && res.error) {
                    setError(res.error);
                  }
                }}
                className="w-full py-3 px-4 rounded-[8px] border border-[#292624] hover:border-[#E0442E] bg-[#141414] hover:bg-[#1a1a1a] text-[#F5F5DC] font-medium text-xs sm:text-sm flex items-center justify-center gap-3 transition-all shadow-sm"
              >
                <svg className="w-4 h-4 flex-shrink-0" viewBox="0 0 24 24">
                  <path fill="#EA4335" d="M12 5c1.6 0 3 .6 4.1 1.7l3.1-3.1C17.3 1.8 14.8 1 12 1 7.5 1 3.7 3.6 1.9 7.3l3.7 2.9C6.5 7.4 9 5 12 5z" />
                  <path fill="#4285F4" d="M23.5 12.3c0-.8-.1-1.7-.2-2.3H12v4.6h6.5c-.3 1.5-1.1 2.8-2.4 3.7l3.7 2.9c2.2-2 3.7-5 3.7-8.9z" />
                  <path fill="#FBBC05" d="M5.6 14.8c-.2-.7-.4-1.5-.4-2.3 0-.8.1-1.6.4-2.3L1.9 7.3C.7 9.7 0 12.3 0 15.2s.7 5.5 1.9 7.9l3.7-2.9z" />
                  <path fill="#34A853" d="M12 23c3.2 0 6-1.1 8-3l-3.7-2.9c-1.1.7-2.5 1.2-4.3 1.2-3 0-5.5-2-6.4-4.8L1.9 16.4C3.7 20.1 7.5 23 12 23z" />
                </svg>
                <span>Continue with Google Workspace (@iar.ac.in)</span>
              </button>
              {error && (
                <p className="text-xs font-mono text-[#FF5140] text-center">{error}</p>
              )}
            </div>

            <div className="flex items-center justify-end">
              <button
                type="button"
                onClick={() => setActiveModal(null)}
                className="text-xs font-mono text-[#A9A49A] hover:text-[#F5F5DC]"
              >
                Cancel
              </button>
            </div>
          </div>
        ) : hackathons.length === 0 ? (
          /* 2. NO HACKATHONS PUBLISHED YET */
          <div className="p-6 space-y-6">
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-xs font-mono text-[#A9A49A]">
                <AlertCircle className="w-3.5 h-3.5 text-[#E0442E]" />
                NO ACTIVE HACKATHONS
              </div>
              <h2 className="text-xl font-medium tracking-tight text-[#F5F5DC]">
                No Sprints Published Yet
              </h2>
              <p className="text-xs text-[#A9A49A] leading-relaxed">
                Talent matchmaking is linked to specific hackathons. Once organizers publish an upcoming sprint, you can post your recruitment radar!
              </p>
            </div>

            <div className="flex items-center justify-end">
              <button
                type="button"
                onClick={() => setActiveModal(null)}
                className="resend-btn-white text-xs"
              >
                Close
              </button>
            </div>
          </div>
        ) : (
          /* 3. ACTIVE FORM SCREEN */
          <form onSubmit={handleSubmit} className="p-6 space-y-6">
            <div>
              <h2 className="text-xl font-medium tracking-tight text-[#F5F5DC]">
                Post Matchmaking Profile
              </h2>
              <p className="text-xs text-[#A9A49A] mt-1">
                Broadcast your availability to prospective squads or recruit specialists for your own team.
              </p>
            </div>

            {/* Type Toggle */}
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setType('LOOKING_TEAM')}
                className={`py-2 px-3 rounded-[6px] text-xs font-mono transition-colors ${
                  type === 'LOOKING_TEAM'
                    ? 'bg-[#141414] border border-[#E0442E] text-[#F5F5DC]'
                    : 'border border-[#292624] text-[#A9A49A] hover:text-[#F5F5DC]'
                }`}
              >
                Solo Hacker (Seeking Squad)
              </button>
              <button
                type="button"
                onClick={() => setType('LOOKING_MEMBER')}
                className={`py-2 px-3 rounded-[6px] text-xs font-mono transition-colors ${
                  type === 'LOOKING_MEMBER'
                    ? 'bg-[#141414] border border-[#E0442E] text-[#F5F5DC]'
                    : 'border border-[#292624] text-[#A9A49A] hover:text-[#F5F5DC]'
                }`}
              >
                Squad Captain (Recruiting)
              </button>
            </div>

            {/* Hackathon Select */}
            <div className="space-y-2">
              <label className="block text-xs font-mono text-[#A9A49A]">
                TARGET HACKATHON
              </label>
              <select
                value={hackathonId || hackathons[0]?.id}
                onChange={(e) => setHackathonId(e.target.value)}
                className="w-full bg-[#050505] border border-[#292624] focus:border-[#E0442E] text-[#F5F5DC] rounded-[6px] px-3 py-2 text-sm outline-none transition-colors font-mono"
              >
                {hackathons.map(h => (
                  <option key={h.id} value={h.id}>
                    {h.title}
                  </option>
                ))}
              </select>
            </div>

            {/* Team Selection if Captain */}
            {type === 'LOOKING_MEMBER' && (
              <div className="space-y-2">
                <label className="block text-xs font-mono text-[#A9A49A]">
                  SELECT YOUR SQUAD
                </label>
                {myTeams.length === 0 ? (
                  <div className="p-3 rounded-[6px] border border-[#292624] text-xs text-[#FF5140] bg-[#0D0D0D]">
                    You haven't founded a squad for this sprint yet. Create a squad first to recruit members.
                  </div>
                ) : (
                  <select
                    value={teamId}
                    onChange={(e) => setTeamId(e.target.value)}
                    className="w-full bg-[#050505] border border-[#292624] focus:border-[#E0442E] text-[#F5F5DC] rounded-[6px] px-3 py-2 text-sm outline-none transition-colors font-mono"
                  >
                    <option value="">Select Squad...</option>
                    {myTeams.map(t => (
                      <option key={t.team_id} value={t.team_id}>
                        {t.team_name} ({t.members.length}/{currentHackathon?.max_team_size || 4} members)
                      </option>
                    ))}
                  </select>
                )}
              </div>
            )}

            {/* Skills Tags */}
            <div className="space-y-2">
              <label className="block text-xs font-mono text-[#A9A49A]">
                {type === 'LOOKING_TEAM' ? 'MY TOP SKILLS' : 'LOOKING FOR SPECIALISTS IN'}
              </label>
              <div className="flex flex-wrap gap-1.5 max-h-32 overflow-y-auto p-1 border border-[#292624] rounded-[6px]">
                {availableSkillOptions.map(skill => {
                  const isSelected = selectedSkills.includes(skill);
                  return (
                    <button
                      key={skill}
                      type="button"
                      onClick={() => toggleSkill(skill)}
                      className={`px-2 py-1 rounded-[4px] text-[11px] font-mono transition-colors ${
                        isSelected
                          ? 'bg-[#1a0b08] text-[#E0442E] border border-[#E0442E]/40 font-medium'
                          : 'bg-[#0D0D0D] text-[#A9A49A] hover:text-[#F5F5DC] border border-[#292624]'
                      }`}
                    >
                      {isSelected ? '✓ ' : '+ '}
                      {skill}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Pitch Bio */}
            <div className="space-y-2">
              <label className="block text-xs font-mono text-[#A9A49A]">
                {type === 'LOOKING_TEAM' ? 'PERSONAL PITCH & AVAILABILITY' : 'WHAT ARE YOU BUILDING & WHO DO YOU NEED?'}
              </label>
              <textarea
                value={bio}
                onChange={(e) => {
                  setBio(e.target.value);
                  setError(null);
                }}
                rows={3}
                placeholder={
                  type === 'LOOKING_TEAM'
                    ? 'e.g. 2nd year CSE, proficient in PyTorch & FastAPI. Looking for a squad building generative AI solutions.'
                    : 'e.g. Building an automated smart campus drone monitor. Looking for 1 frontend lead and 1 embedded dev.'
                }
                className="w-full bg-[#050505] border border-[#292624] focus:border-[#E0442E] text-[#F5F5DC] rounded-[6px] p-3 text-sm outline-none transition-colors resize-none placeholder:text-[#68635B]"
              />
              {error && (
                <p className="text-xs font-mono text-[#FF5140]">{error}</p>
              )}
            </div>

            {/* Actions */}
            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setActiveModal(null)}
                className="resend-btn-ghost text-xs"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="resend-btn-red text-xs"
              >
                <span>Publish to Talent Radar</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
