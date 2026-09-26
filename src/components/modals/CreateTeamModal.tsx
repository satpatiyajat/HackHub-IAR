import React, { useState } from 'react';
import { useHackHub } from '../../context/HackHubContext';
import {
  X,
  Copy,
  Check,
  ArrowRight,
  ShieldCheck,
  KeyRound,
  Users,
  AlertCircle,
  Lock
} from 'lucide-react';
import confetti from 'canvas-confetti';

export const CreateTeamModal: React.FC = () => {
  const {
    activeModal,
    setActiveModal,
    createTeam,
    hackathons,
    preselectedHackathonId,
    currentUser,
    signInWithGoogle
  } = useHackHub();

  const [selectedHackathonId, setSelectedHackathonId] = useState(
    preselectedHackathonId || hackathons[0]?.id || ''
  );
  const [teamName, setTeamName] = useState('');
  const [leadRole, setLeadRole] = useState('Team Lead & Architect');
  const [createdResult, setCreatedResult] = useState<{ join_code: string; team_name: string } | null>(null);
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (activeModal !== 'create-team') return null;

  const currentHackathon = hackathons.find(h => h.id === selectedHackathonId) || hackathons[0];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentUser) {
      setError('Please sign in with your official @iar.ac.in account first.');
      return;
    }
    if (!selectedHackathonId && hackathons.length === 0) {
      setError('No active hackathon available to register for.');
      return;
    }
    if (!teamName.trim()) {
      setError('Please specify a squad name.');
      return;
    }

    const targetHackId = selectedHackathonId || hackathons[0]?.id;
    const res = createTeam(targetHackId, teamName.trim(), leadRole);
    if (res.success && res.team) {
      setCreatedResult({
        join_code: res.team.join_code,
        team_name: res.team.team_name
      });
      try {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 }
        });
      } catch (err) {}
    } else {
      setError(res.message || 'Failed to create team.');
    }
  };

  const handleCopy = () => {
    if (!createdResult) return;
    navigator.clipboard.writeText(createdResult.join_code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-[#050505]/80 backdrop-blur-md transition-opacity"
        onClick={() => {
          setActiveModal(null);
          setCreatedResult(null);
        }}
      />

      {/* Modal Dialog: Resend Card Specs */}
      <div className="relative w-full max-w-lg bg-[#050505] border border-[#292624] rounded-[16px] overflow-hidden z-10 shadow-2xl">
        {/* Terminal Header */}
        <div className="px-6 py-4 border-b border-[#292624] flex items-center justify-between bg-[#0D0D0D]/70">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#E0442E]" />
            <span className="font-mono text-xs text-[#A9A49A]">
              team.register --scope=@iar.ac.in
            </span>
          </div>
          <button
            onClick={() => {
              setActiveModal(null);
              setCreatedResult(null);
            }}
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
                Sign In to Create a Squad
              </h2>
              <p className="text-xs text-[#A9A49A] leading-relaxed">
                Squad creators are designated as <strong className="text-[#F5F5DC]">Team Leads</strong> and issue cryptographic join codes. You must sign in with your official university account to continue.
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
        ) : createdResult ? (
          /* 2. SUCCESS SCREEN WITH JOIN CODE */
          <div className="p-6 space-y-6">
            <div className="space-y-1">
              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#6FAF7B]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#6FAF7B]" />
                ROSTER INITIALIZED
              </span>
              <h2 className="text-xl font-medium tracking-tight text-[#F5F5DC]">
                Squad Created Successfully
              </h2>
              <p className="text-xs text-[#A9A49A]">
                Share this alphanumeric join code with teammates. Anyone with an @iar.ac.in account can join with 1 click.
              </p>
            </div>

            {/* Code Box */}
            <div className="p-6 rounded-[16px] border border-[#292624] bg-[#0A0A0A] text-center space-y-3">
              <p className="text-xs font-mono text-[#A9A49A] uppercase tracking-wider">
                {createdResult.team_name} • Join Code
              </p>
              <div className="font-mono text-3xl sm:text-4xl font-semibold tracking-widest text-[#E0442E]">
                {createdResult.join_code}
              </div>
              <p className="text-[11px] font-mono text-[#68635B]">
                Format: IAR followed by 4 digits (no hyphen)
              </p>

              <button
                onClick={handleCopy}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-[6px] border border-[#292624] hover:border-[#E0442E] text-xs font-mono text-[#F5F5DC] transition-colors"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[#6FAF7B]" />
                    <span className="text-[#6FAF7B]">Copied to Clipboard</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5 text-[#E0442E]" />
                    <span>Copy Join Code</span>
                  </>
                )}
              </button>
            </div>

            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                onClick={() => {
                  setActiveModal(null);
                  setCreatedResult(null);
                }}
                className="resend-btn-red text-xs w-full text-center justify-center"
              >
                Done & Return to Dashboard
              </button>
            </div>
          </div>
        ) : hackathons.length === 0 ? (
          /* 3. NO HACKATHONS PUBLISHED YET */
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
                Squads must register under an active campus hackathon. There are currently no hackathons published. Chapter leads and faculty will publish new sprints soon!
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
          /* 4. ACTIVE FORM SCREEN */
          <form onSubmit={handleSubmit} className="p-6 space-y-6">
            <div>
              <h2 className="text-xl font-medium tracking-tight text-[#F5F5DC]">
                Create New Hackathon Squad
              </h2>
              <p className="text-xs text-[#A9A49A] mt-1">
                You will be assigned as Team Lead. An instant <code className="text-[#E0442E]">IARXXXX</code> code will be generated.
              </p>
            </div>

            {/* Hackathon Select */}
            <div className="space-y-2">
              <label className="block text-xs font-mono text-[#A9A49A]">
                SELECT HACKATHON
              </label>
              <select
                value={selectedHackathonId || hackathons[0]?.id}
                onChange={(e) => setSelectedHackathonId(e.target.value)}
                className="w-full bg-[#050505] border border-[#292624] focus:border-[#E0442E] text-[#F5F5DC] rounded-[6px] px-3 py-2 text-sm outline-none transition-colors font-mono"
              >
                {hackathons.map(h => (
                  <option key={h.id} value={h.id}>
                    {h.title} ({h.min_team_size}–{h.max_team_size} members)
                  </option>
                ))}
              </select>
            </div>

            {/* Team Name */}
            <div className="space-y-2">
              <label className="block text-xs font-mono text-[#A9A49A]">
                SQUAD NAME
              </label>
              <input
                type="text"
                value={teamName}
                onChange={(e) => {
                  setTeamName(e.target.value);
                  setError(null);
                }}
                placeholder="e.g. Sentinels of Turing"
                className="w-full bg-[#050505] border border-[#292624] focus:border-[#E0442E] text-[#F5F5DC] rounded-[6px] px-3 py-2 text-sm outline-none transition-colors placeholder:text-[#68635B]"
              />
              {error && (
                <p className="text-xs font-mono text-[#FF5140]">{error}</p>
              )}
            </div>

            {/* Lead Role */}
            <div className="space-y-2">
              <label className="block text-xs font-mono text-[#A9A49A]">
                YOUR ROLE AS CAPTAIN
              </label>
              <select
                value={leadRole}
                onChange={(e) => setLeadRole(e.target.value)}
                className="w-full bg-[#050505] border border-[#292624] focus:border-[#E0442E] text-[#F5F5DC] rounded-[6px] px-3 py-2 text-sm outline-none transition-colors font-mono"
              >
                <option value="Team Lead & Architect">Team Lead & Systems Architect</option>
                <option value="Lead Frontend Engineer">Lead Frontend Engineer</option>
                <option value="Lead Backend / ML">Lead Backend / ML Specialist</option>
                <option value="Design & Product Lead">Design & Product Lead</option>
              </select>
            </div>

            {currentHackathon && (
              <div className="flex items-start gap-2.5 p-3 rounded-[6px] border border-[#292624] text-[11px] font-mono text-[#A9A49A] bg-[#0D0D0D]">
                <ShieldCheck className="w-3.5 h-3.5 text-[#6FAF7B] shrink-0 mt-0.5" />
                <span>
                  Capacity: <strong className="text-[#F5F5DC]">{currentHackathon.min_team_size} to {currentHackathon.max_team_size} members</strong>. If minimum count is not met by cutoff, the squad will be flagged ineligible.
                </span>
              </div>
            )}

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
                <span>Initialize Squad & Code</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
