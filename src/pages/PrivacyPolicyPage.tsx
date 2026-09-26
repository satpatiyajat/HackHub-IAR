import React from 'react';
import { useHackHub } from '../context/HackHubContext';
import { ArrowLeft } from 'lucide-react';

export const PrivacyPolicyPage: React.FC = () => {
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
          <span className="bio-counter">GOVERNANCE</span>
          <span className="font-mono text-xs text-[#a1a4a5]">INSTITUTE OF ADVANCED RESEARCH</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-normal text-[#ffffff] tracking-[-0.03em]">
          Privacy Policy
        </h1>
        <p className="text-xs font-mono text-[#6e727a]">
          REVISION: SEPTEMBER 2026 • JURISDICTION: IAR CAMPUS BYLAWS
        </p>
      </div>

      {/* Editorial Content with Resend Styling */}
      <div className="space-y-8 text-xs sm:text-sm text-[#a1a4a5] leading-relaxed">
        <section className="space-y-2">
          <h2 className="text-base font-medium text-[#ffffff] flex items-center gap-2">
            <span className="font-mono text-[#9281f7]">01.</span> Institutional Scope & Authentication
          </h2>
          <p>
            IAR HackHub is exclusively provided for enrolled students, club chairs, and faculty members of the Institute of Advanced Research (IAR), Gandhinagar. All accounts authenticate via Google Workspace Single Sign-On restricted strictly to the institutional domain (<code className="font-mono text-[#9281f7]">hd=iar.ac.in</code>). Personal Gmail or external accounts are strictly blocked.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-medium text-[#ffffff] flex items-center gap-2">
            <span className="font-mono text-[#9281f7]">02.</span> Telemetry & Data Collection
          </h2>
          <p>We adhere to strict institutional data minimization standards:</p>
          <ul className="space-y-2 list-disc pl-5 text-[#a1a4a5]">
            <li><strong className="text-[#ffffff]">Identity Records:</strong> Official university email address, student roll number, and Google profile name.</li>
            <li><strong className="text-[#ffffff]">Academic Context:</strong> Department of study (e.g. Computer Science, Biotechnology) and graduation year.</li>
            <li><strong className="text-[#ffffff]">Matchmaking Telemetry:</strong> Self-selected skill tags and public pitches voluntarily submitted to the peer directory.</li>
            <li><strong className="text-[#ffffff]">Roster Records:</strong> Squad creations, join code entries (<code className="font-mono text-[#9281f7]">IARXXXX</code>), and in-app invitation responses.</li>
          </ul>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-medium text-[#ffffff] flex items-center gap-2">
            <span className="font-mono text-[#9281f7]">03.</span> Roster Visibility & CSV Data Exports
          </h2>
          <p>
            When you create or join a squad using a 7-character join code, your name, email, and squad role become visible to teammates and verified event organizers. Organizers utilize the <strong>Organizer Command Desk</strong> to export CSV attendance spreadsheets strictly for printing event badges, lab check-ins, and certificates. Roster data is never sold or provided to commercial entities.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-medium text-[#ffffff] flex items-center gap-2">
            <span className="font-mono text-[#9281f7]">04.</span> Data Retention & Rights
          </h2>
          <p>
            Event rosters and matchmaking posts are archived at the conclusion of each academic semester. Students can request data removal or profile anonymization by contacting <code className="font-mono text-[#9281f7]">hackhub@iar.ac.in</code>.
          </p>
        </section>
      </div>
    </div>
  );
};
