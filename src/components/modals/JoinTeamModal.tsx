import React, { useState } from 'react';
import { useHackHub } from '../../context/HackHubContext';
import {
  KeyRound,
  X,
  Users,
  CheckCircle2,
  AlertCircle,
  ArrowRight,
  Terminal,
  ShieldCheck
} from 'lucide-react';
import confetti from 'canvas-confetti';

export const JoinTeamModal: React.FC = () => {
  const { activeModal, setActiveModal, joinTeamWithCode, currentUser, teams, hackathons } = useHackHub();
  const [code, setCode] = useState('');
  const [role, setRole] = useState('Frontend Engineer');
  const [error, setError] = useState<string | null>(null);
  const [matchedTeam, setMatchedTeam] = useState<any | null>(null);

  if (activeModal !== 'join-code') return null;

  const handleCodeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value.toUpperCase();
    setCode(val);
    setError(null);

    const clean = val.trim().replace(/[-\s]/g, '');
    const found = teams.find(t => t.join_code.toUpperCase() === clean);
    if (found) {
      const hack = hackathons.find(h => h.id === found.hackathon_id);
      setMatchedTeam({ ...found, hackathonTitle: hack?.title, maxTeamSize: hack?.max_team_size });
    } else {
      setMatchedTeam(null);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!code.trim()) {
      setError('Please enter a team join code.');
      return;
    }

    const clean = code.trim().replace(/[-\s]/g, '').toUpperCase();
    const isValidFormat = /^IAR\d{4}$/.test(clean);
    if (!isValidFormat) {
      setError('Join code must follow format: "IAR" followed by 4 digits without hyphen (e.g. IAR2048, IAR8192).');
      return;
    }

    const res = joinTeamWithCode(clean, role);
    if (res.success) {
      try {
        confetti({
          particleCount: 70,
          spread: 60,
          origin: { y: 0.6 }
        });
      } catch (err) {}
      setActiveModal(null);
      setCode('');
    } else {
      setError(res.message || 'Unable to join team.');
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-[#050505]/80 backdrop-blur-md transition-opacity"
        onClick={() => setActiveModal(null)}
      />

      {/* Modal Dialog: Resend Card Specs (#050505, 1px #292624 border, 16px radius) */}
      <div className="relative w-full max-w-lg bg-[#050505] border border-[#292624] rounded-[16px] overflow-hidden z-10 transition-all">
        {/* Terminal Header Bar */}
        <div className="px-6 py-4 border-b border-[#292624] flex items-center justify-between bg-[#0D0D0D]/70">
          <div className="flex items-center gap-2.5">
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-[#292624]" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#292624]" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#292624]" />
            </div>
            <span className="font-mono text-xs text-[#A9A49A] ml-2">
              auth.team_join --format=IARXXXX
            </span>
          </div>
          <button
            onClick={() => setActiveModal(null)}
            className="p-1 rounded-[6px] border border-transparent hover:border-[#292624] text-[#A9A49A] hover:text-[#F5F5DC] transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Content */}
        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          <div>
            <h2 className="text-xl font-medium tracking-tight text-[#F5F5DC]">
              Enter Team Join Code
            </h2>
            <p className="text-xs text-[#A9A49A] mt-1">
              Join an existing hackathon squad instantly. Codes are strictly 7 alphanumeric characters.
            </p>
          </div>

          {/* Code Input */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs">
              <label className="font-mono text-[#A9A49A]">TEAM JOIN CODE</label>
              <span className="font-mono text-[11px] text-[#68635B]">IAR + 4 DIGITS</span>
            </div>

            <div className="relative">
              <input
                type="text"
                value={code}
                onChange={handleCodeChange}
                placeholder="IAR2048"
                maxLength={7}
                autoFocus
                className="w-full bg-[#050505] border border-[#292624] focus:border-[#E0442E] text-[#F5F5DC] rounded-[6px] px-4 py-3 text-lg font-mono tracking-widest uppercase placeholder:text-[#68635B] outline-none transition-colors"
              />
              {matchedTeam && (
                <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-1 text-[#6FAF7B] text-xs font-mono">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>FOUND</span>
                </div>
              )}
            </div>

            {error && (
              <div className="flex items-center gap-2 text-xs font-mono text-[#FF5140] pt-1">
                <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                <span>{error}</span>
              </div>
            )}
          </div>

          {/* Real-time Team Detection Card */}
          {matchedTeam && (
            <div className="p-4 rounded-[6px] border border-[#292624] bg-[#0D0D0D] space-y-2 text-xs">
              <div className="flex items-center justify-between font-mono">
                <span className="text-[#A9A49A]">MATCHED SQUAD:</span>
                <span className="text-[#E0442E] font-semibold">{matchedTeam.team_name}</span>
              </div>
              <div className="flex items-center justify-between text-[#A9A49A]">
                <span>Event:</span>
                <span className="text-[#F5F5DC]">{matchedTeam.hackathonTitle}</span>
              </div>
              <div className="flex items-center justify-between text-[#A9A49A]">
                <span>Current Roster:</span>
                <span className="font-mono text-[#F5F5DC]">
                  {matchedTeam.members.length} / {matchedTeam.maxTeamSize} Members
                </span>
              </div>
            </div>
          )}

          {/* Role Selection */}
          <div className="space-y-2">
            <label className="block text-xs font-mono text-[#A9A49A]">
              YOUR SQUAD ROLE
            </label>
            <select
              value={role}
              onChange={(e) => setRole(e.target.value)}
              className="w-full bg-[#050505] border border-[#292624] focus:border-[#E0442E] text-[#F5F5DC] rounded-[6px] px-3 py-2 text-sm outline-none transition-colors"
            >
              <option value="Frontend Engineer">Frontend Engineer (React / TypeScript)</option>
              <option value="Backend Architect">Backend Architect (Node / Python / APIs)</option>
              <option value="ML / AI Specialist">ML / AI Specialist (PyTorch / Models)</option>
              <option value="UI/UX Designer">UI/UX Designer (Product / Design System)</option>
              <option value="Data Scientist">Data Scientist / Bioinformatics</option>
              <option value="Cybersecurity Analyst">Cybersecurity Analyst / CTF</option>
            </select>
          </div>

          {/* One-Team Constraint Warning (FR-3.2) */}
          <div className="flex items-start gap-2.5 p-3 rounded-[6px] border border-[#292624] text-[11px] text-[#A9A49A] font-mono leading-relaxed bg-[#0D0D0D]/50">
            <ShieldCheck className="w-3.5 h-3.5 text-[#6FAF7B] shrink-0 mt-0.5" />
            <span>
              <strong className="text-[#F5F5DC]">FR-3.2 Rule:</strong> You will be enrolled under <code className="text-[#E0442E]">{currentUser?.email}</code>. University policy permits one team per hackathon.
            </span>
          </div>

          {/* Action Buttons in Resend Style (Ghost and Red Action) */}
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
              <span>Confirm & Join Roster</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
