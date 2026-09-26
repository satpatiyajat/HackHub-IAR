import React from 'react';
import { useHackHub } from '../context/HackHubContext';
import { HeroSquadRadar } from '../components/home/HeroSquadRadar';
import { ShieldCheck, Terminal, Users, ArrowRight, KeyRound } from 'lucide-react';

export const MissionControlPage: React.FC = () => {
  const { hackathons, setActiveModal, setPreselectedHackathonId } = useHackHub();

  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-12 md:py-16 space-y-12">
      {/* Page Header in Resend Style */}
      <div className="space-y-4">
        <div className="flex items-center gap-2">
          <span className="bio-counter">01 / TELEMETRY</span>
          <span className="font-mono text-xs text-[#A9A49A]">CAMPUS SQUAD RADAR</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-normal text-[#F5F5DC] tracking-[-0.04em]">
          Mission Control // IAR
        </h1>
        <p className="text-base text-[#A9A49A] max-w-2xl font-normal">
          Real-time squad assembly, ticking countdown to roster lock-in, and autonomous campus rule verification across all active hackathon tracks.
        </p>

        {/* Quick Action Buttons */}
        <div className="flex flex-wrap items-center gap-3 pt-2">
          <button
            onClick={() => {
              setPreselectedHackathonId(hackathons[0]?.id);
              setActiveModal('create-team');
            }}
            className="resend-btn-red text-xs"
          >
            <span>Create Squad</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={() => setActiveModal('join-code')}
            className="resend-btn-ghost text-xs"
          >
            <KeyRound className="w-3.5 h-3.5 text-[#E0442E]" />
            <span>Enter Join Code</span>
          </button>
        </div>
      </div>

      {/* Centerpiece: Interactive Mission Control HUD */}
      <div className="max-w-4xl">
        <HeroSquadRadar
          onOpenCreateTeam={() => {
            setPreselectedHackathonId(hackathons[0]?.id);
            setActiveModal('create-team');
          }}
          onOpenJoinCode={() => setActiveModal('join-code')}
        />
      </div>

      {/* Institutional Architecture Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-6 border-t border-[#292624]">
        <div className="resend-card p-5 space-y-2 hover:border-[#423E3A] transition-colors">
          <div className="font-mono text-xs text-[#E0442E] flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4" />
            <span>FR-3.2 One-Team Rule</span>
          </div>
          <p className="text-xs text-[#A9A49A] leading-relaxed">
            Eliminates double-registrations. Students cannot join multiple squads simultaneously for the same sprint.
          </p>
        </div>

        <div className="resend-card p-5 space-y-2 hover:border-[#423E3A] transition-colors">
          <div className="font-mono text-xs text-[#6FAF7B] flex items-center gap-1.5">
            <Terminal className="w-4 h-4" />
            <span>Instant 7-Char Code</span>
          </div>
          <p className="text-xs text-[#A9A49A] leading-relaxed">
            Zero email invite links. Squad leaders share their unique 7-character code (e.g. IAR2048) for instant enrollment.
          </p>
        </div>

        <div className="resend-card p-5 space-y-2 hover:border-[#423E3A] transition-colors">
          <div className="font-mono text-xs text-[#FF5140] flex items-center gap-1.5">
            <Users className="w-4 h-4" />
            <span>@iar.ac.in Verified</span>
          </div>
          <p className="text-xs text-[#A9A49A] leading-relaxed">
            Strict domain enforcement guarantees that all hackathon roster submissions are from verified campus students.
          </p>
        </div>
      </div>
    </div>
  );
};
