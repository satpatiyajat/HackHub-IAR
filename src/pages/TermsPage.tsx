import React from 'react';
import { useHackHub } from '../context/HackHubContext';
import { ArrowLeft } from 'lucide-react';

export const TermsPage: React.FC = () => {
  const { setActivePage } = useHackHub();

  return (
    <div className="max-w-[800px] mx-auto px-4 sm:px-6 py-12 md:py-16 space-y-12">
      <button
        onClick={() => setActivePage('home')}
        className="inline-flex items-center gap-2 text-xs font-mono text-[#a1a4a5] hover:text-[#ffffff] transition-colors"
      >
        <ArrowLeft className="w-3.5 h-3.5" />
        <span>Return to Platform</span>
      </button>

      {/* Header */}
      <div className="space-y-3 pb-8 border-b border-[#292d30]">
        <div className="flex items-center gap-2">
          <span className="bio-counter">CONDUCT</span>
          <span className="font-mono text-xs text-[#a1a4a5]">INSTITUTE OF ADVANCED RESEARCH</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-normal text-[#ffffff] tracking-[-0.03em]">
          Terms of Service
        </h1>
        <p className="text-xs font-mono text-[#6e727a]">
          LAST UPDATED: SEPTEMBER 2026 • IAR STUDENT DISCIPLINARY BYLAWS
        </p>
      </div>

      {/* Content */}
      <div className="space-y-8 text-xs sm:text-sm text-[#a1a4a5] leading-relaxed">
        <section className="space-y-2">
          <h2 className="text-base font-medium text-[#ffffff] flex items-center gap-2">
            <span className="font-mono text-[#9281f7]">01.</span> Institutional Acceptance & Eligibility
          </h2>
          <p>
            By signing in with your <code className="font-mono text-[#9281f7]">@iar.ac.in</code> credentials and creating or joining a team, you agree to adhere to these Terms of Service and the broader University Code of Conduct. Participation is restricted to actively enrolled students in good academic standing.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-medium text-[#ffffff] flex items-center gap-2">
            <span className="font-mono text-[#9281f7]">02.</span> Team Formation & FR-3.2 One-Team Constraint
          </h2>
          <div className="p-4 rounded-[6px] border border-[#292d30] bg-[#0b0e14] text-[#f0f0f0]">
            <strong className="text-[#3ad389] font-mono">FR-3.2 Guardrail:</strong> A student may register for only one squad per hackathon. Attempting to enter multiple join codes triggers automated atomic rejection.
          </div>
          <p>
            Team Leads generate a unique 7-character Join Code (<code className="font-mono text-[#9281f7]">IARXXXX</code>) upon squad initialization. The lead is responsible for code distribution and ensuring the squad satisfies the minimum and maximum capacity caps before the registration deadline.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-medium text-[#ffffff] flex items-center gap-2">
            <span className="font-mono text-[#9281f7]">03.</span> Sub-Capacity Squads at Registration Cutoff
          </h2>
          <p>
            If a registered squad's membership is lower than the mandated <code className="font-mono text-[#9281f7]">min_team_size</code> when registration closes, the squad status automatically transitions to <em>"Ineligible: Minimum Size Not Met"</em>. Organizers reserve the right to facilitate voluntary squad merges prior to the opening ceremony.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-medium text-[#ffffff] flex items-center gap-2">
            <span className="font-mono text-[#9281f7]">04.</span> Intellectual Property & Academic Honesty
          </h2>
          <p>
            All code authored during hackathons remains the exclusive intellectual property of student creators. Plagiarism, pre-built proprietary software masquerading as live sprint code, or unauthorized hardware tampering will result in immediate disqualification and referral to the academic integrity committee.
          </p>
        </section>
      </div>
    </div>
  );
};
