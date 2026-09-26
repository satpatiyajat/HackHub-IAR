import React, { useState } from 'react';
import { useHackHub } from '../context/HackHubContext';
import {
  Terminal,
  KeyRound,
  Users,
  LayoutDashboard,
  ShieldCheck,
  FileSpreadsheet,
  ArrowRight,
  CheckCircle2,
  Copy,
  Check
} from 'lucide-react';

export const ServicesPage: React.FC = () => {
  const { setActiveModal, setActivePage, currentUser } = useHackHub();
  const [sandboxCode, setSandboxCode] = useState('IAR2048');
  const [sandboxFeedback, setSandboxFeedback] = useState<string | null>(null);

  const modules = [
    {
      code: 'MOD_01',
      title: 'Hackathon Discovery Engine',
      category: 'CORE FEED',
      desc: 'Centralized live campus feed showing real-time event status (Upcoming, Live, Past), registration deadlines, prize pools, and verified club organizers.',
      metric: '100% DEADLINE ACCURACY • ZERO MISSED ANNOUNCEMENTS'
    },
    {
      code: 'MOD_02',
      title: '7-Character Join Code Architecture',
      category: 'TEAM FORMATION',
      desc: 'Instant alphanumeric join codes formatted strictly as "IAR" followed by 4 digits without hyphen (e.g. IAR2048). Team leads share codes; members enroll with 1 click.',
      metric: 'ATOMIC VALIDATION • NO HYPHEN CONFUSION'
    },
    {
      code: 'MOD_03',
      title: 'Peer Matchmaking Radar',
      category: 'TALENT GRID',
      desc: 'Dedicated matchmaking directory where solo students post skill tags (Frontend, ML, UI/UX) and team captains dispatch direct in-app invitations with Accept/Decline workflows.',
      metric: '>40% SOLO MATCH CONVERSION'
    },
    {
      code: 'MOD_04',
      title: 'Organizer Command Desk',
      category: 'CAMPUS OPS',
      desc: 'Full administrative panel for student clubs (ACM, IEEE, Biotech Society) to publish hackathons, monitor live team enrollments, and check team eligibility.',
      metric: 'SELF-SERVE PUBLISHING • REAL-TIME CAPS'
    },
    {
      code: 'MOD_05',
      title: '1-Click CSV Roster Export',
      category: 'ADMIN UTILITY',
      desc: 'Single-click export of complete team rosters into structured CSV format for physical security passes, lab access check-ins, and certificate generation.',
      metric: 'INSTANT SPREADSHEET FOR BADGING'
    },
    {
      code: 'MOD_06',
      title: 'Institutional Domain Security',
      category: 'GOVERNANCE',
      desc: 'Strict Google Workspace domain gating to @iar.ac.in accounts. Rigorous FR-3.2 integrity constraints ensuring each student is registered in only one team per hackathon.',
      metric: 'OAUTH hd=iar.ac.in RESTRICTION'
    }
  ];

  const handleTestSandbox = () => {
    const clean = sandboxCode.trim().replace(/[-\s]/g, '').toUpperCase();
    const isValid = /^IAR\d{4}$/.test(clean);
    if (!isValid) {
      setSandboxFeedback('Invalid Format: Must be "IAR" followed by 4 digits without hyphen (e.g. IAR2048, IAR8192).');
    } else {
      setSandboxFeedback(`Valid Join Code! Parsed: Prefix="IAR", SquadId="${clean.slice(3)}". Ready for atomic DB check.`);
    }
  };

  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-12 md:py-16 space-y-20">
      {/* Header */}
      <div className="space-y-4 max-w-3xl">
        <div className="flex items-center gap-2">
          <span className="bio-counter">02 / SERVICES</span>
          <span className="font-mono text-xs text-[#a1a4a5]">PLATFORM ARCHITECTURE</span>
        </div>
        <h1 className="text-4xl sm:text-5xl font-normal text-[#ffffff] tracking-[-0.05em] leading-tight">
          Campus hackathon infrastructure, <br />
          <span className="text-[#a1a4a5]">engineered for speed.</span>
        </h1>
        <p className="text-base text-[#a1a4a5] leading-relaxed">
          Six foundational modules engineered to resolve the end-to-end hackathon lifecycle for students, club chairs, and university faculty.
        </p>
      </div>

      {/* Services Grid: Resend Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {modules.map((mod, idx) => (
          <div
            key={mod.code}
            className="resend-card p-6 flex flex-col justify-between space-y-4"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="text-[#9281f7]">{mod.code}</span>
                <span className="text-[#6e727a]">{mod.category}</span>
              </div>

              <h3 className="text-lg font-medium text-[#ffffff]">
                {mod.title}
              </h3>

              <p className="text-xs text-[#a1a4a5] leading-relaxed">
                {mod.desc}
              </p>
            </div>

            <div className="pt-4 border-t border-[#292d30] font-mono text-[10px] text-[#3ad389]">
              {mod.metric}
            </div>
          </div>
        ))}
      </div>

      {/* Interactive Sandbox: Resend Terminal Code Window */}
      <div className="space-y-4">
        <div className="space-y-1">
          <h2 className="text-2xl font-normal text-[#ffffff] tracking-[-0.03em]">
            Join Code Validation Sandbox
          </h2>
          <p className="text-xs text-[#a1a4a5]">
            Test the client-side validation logic for the 7-character join code specification.
          </p>
        </div>

        <div className="resend-code-window p-4 sm:p-6 space-y-4 overflow-hidden">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#292d30] text-xs font-mono text-[#6e727a]">
            <span>validator.spec.ts</span>
            <span className="text-[#9281f7] text-[11px] sm:text-xs">REGEX: /^IAR\d{4}$/</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
            <div className="md:col-span-8 space-y-3">
              <label className="block text-xs font-mono text-[#a1a4a5]">
                ENTER CANDIDATE JOIN CODE
              </label>
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 sm:gap-3">
                <input
                  type="text"
                  value={sandboxCode}
                  onChange={(e) => {
                    setSandboxCode(e.target.value.toUpperCase());
                    setSandboxFeedback(null);
                  }}
                  maxLength={7}
                  placeholder="IAR2048"
                  className="w-full sm:w-auto sm:max-w-xs bg-[#000000] border border-[#292d30] focus:border-[#ffffff] text-[#ffffff] px-4 py-2.5 rounded-[6px] font-mono text-sm sm:text-base uppercase outline-none"
                />
                <button
                  type="button"
                  onClick={handleTestSandbox}
                  className="resend-btn-white text-xs py-2.5 px-4 whitespace-nowrap justify-center"
                >
                  Verify Format
                </button>
              </div>

              {sandboxFeedback && (
                <div className={`p-3 rounded-[6px] border text-xs font-mono ${
                  sandboxFeedback.startsWith('Valid')
                    ? 'border-[#3ad389]/30 bg-[#0b0e14] text-[#3ad389]'
                    : 'border-[#ff9592]/30 bg-[#0b0e14] text-[#ff9592]'
                }`}>
                  {sandboxFeedback}
                </div>
              )}
            </div>

            <div className="md:col-span-4 p-4 rounded-[6px] border border-[#292d30] bg-[#0b0e14] space-y-2 text-xs font-mono text-[#a1a4a5]">
              <div className="text-[#ffffff] font-medium">SPEC RULES:</div>
              <div>• Total Length: 7 chars</div>
              <div>• Prefix: "IAR"</div>
              <div>• Suffix: 4 numeric digits</div>
              <div>• Hyphens: Disallowed</div>
            </div>
          </div>
        </div>
      </div>

      {/* Organizer Callout */}
      <div className="p-8 rounded-[16px] border border-[#292d30] bg-[#000000] flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div className="space-y-1">
          <h3 className="text-xl font-normal text-[#ffffff]">Hosting a campus hackathon?</h3>
          <p className="text-xs text-[#a1a4a5]">Club chairs can access the Organizer Desk to view live squads and export badging rosters.</p>
        </div>
        {currentUser && (currentUser.role === 'ORGANIZER' || currentUser.role === 'ADMIN') ? (
          <button
            onClick={() => setActiveModal('organizer-desk')}
            className="resend-btn-white text-xs whitespace-nowrap"
          >
            <span>Launch Organizer Desk</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        ) : (
          <div className="flex items-center gap-2 text-xs font-mono text-[#A9A49A] border border-[#292624] px-3 py-2 rounded-[6px] bg-[#0D0D0D]">
            <ShieldCheck className="w-4 h-4 text-[#E0442E]" />
            <span>Restricted to Verified Organizers</span>
          </div>
        )}
      </div>
    </div>
  );
};
