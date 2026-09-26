import React from 'react';
import { useHackHub } from '../context/HackHubContext';
import { ArrowRight, ShieldCheck, CheckCircle2 } from 'lucide-react';

export const AboutPage: React.FC = () => {
  const { setActivePage } = useHackHub();

  const leadership = [
    {
      name: 'Sneha Sharma',
      role: 'CHAIR, IAR ACM CHAPTER',
      dept: '3rd Year B.Tech IT',
      badge: 'ORGANIZER',
      bio: 'Leading hackathon operations and student developer community initiatives. Architect of the self-serve roster export standard.',
      email: 'sneha.s@iar.ac.in'
    },
    {
      name: 'Aarav Patel',
      role: 'STUDENT LEAD & FRONTEND',
      dept: '2nd Year B.Tech CSE',
      badge: 'BUILDER',
      bio: 'Advocating for first-time hackers, building accessible team formation UX, and ensuring smooth peer onboarding.',
      email: 'aarav.p@iar.ac.in'
    },
    {
      name: 'Dr. Rajesh Mehta',
      role: 'FACULTY COORDINATOR',
      dept: 'Head, Computer Science Dept',
      badge: 'FACULTY',
      bio: 'Integrating student competitive programming into academic lab credits and liaising with university administration.',
      email: 'rajesh.m@iar.ac.in'
    },
    {
      name: 'Priya Nair',
      role: 'MATCHMAKING & AI LEAD',
      dept: '3rd Year Data Science & AI',
      badge: 'RESEARCHER',
      bio: 'Designing skill-pairing heuristics and curating benchmark open research datasets for campus engineering hackathons.',
      email: 'priya.n@iar.ac.in'
    }
  ];

  const milestones = [
    {
      period: '2024 Q3',
      title: 'Problem Identification',
      desc: 'Over 65% of campus hackathon participants reported missing teammates or delayed registrations due to manual Google Form management.'
    },
    {
      period: '2025 Q1',
      title: 'Join Code Protocol',
      desc: 'Pioneered the 7-character alphanumeric join code specification (IARXXXX) enabling instant squad assembly without registration link confusion.'
    },
    {
      period: '2025 Q4',
      title: 'ACM & Club Adoption',
      desc: 'Adopted as the official hackathon management infrastructure across ACM, IEEE, and Biotechnology clubs at IAR Gandhinagar.'
    },
    {
      period: '2026 Q1',
      title: 'Autonomous Roster CSV Pipeline',
      desc: 'Integrated automated CSV attendance generation for student badging, eliminating manual data entry for faculty coordinators.'
    }
  ];

  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-12 md:py-16 space-y-20">
      {/* Header Section */}
      <div className="space-y-4 max-w-3xl">
        <div className="flex items-center gap-2">
          <span className="bio-counter">03 / ECOSYSTEM</span>
          <span className="font-mono text-xs text-[#a1a4a5]">INSTITUTE OF ADVANCED RESEARCH</span>
        </div>
        <h1 className="text-4xl sm:text-5xl font-normal text-[#ffffff] tracking-[-0.05em] leading-tight">
          Unifying student innovation <br />
          <span className="text-[#a1a4a5]">at IAR Gandhinagar.</span>
        </h1>
        <p className="text-base text-[#a1a4a5] leading-relaxed">
          HackHub IAR was built by students, organizers, and faculty to eliminate the chaos of campus hackathons. We provide an institutional-grade infrastructure where ideas turn into working code without administrative friction.
        </p>
      </div>

      {/* Core Principles: Resend Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="resend-card p-6 space-y-3">
          <div className="font-mono text-xs text-[#9281f7]">01 // SPEED</div>
          <h3 className="text-lg font-medium text-[#ffffff]">Zero Friction Team Formation</h3>
          <p className="text-xs text-[#a1a4a5] leading-relaxed">
            Team captains share a simple 7-character code like <code className="text-[#9281f7]">IAR2048</code>. Teammates join in 2 seconds with atomic verification.
          </p>
        </div>

        <div className="resend-card p-6 space-y-3">
          <div className="font-mono text-xs text-[#3ad389]">02 // INTEGRITY</div>
          <h3 className="text-lg font-medium text-[#ffffff]">Domain Authentication</h3>
          <p className="text-xs text-[#a1a4a5] leading-relaxed">
            All participants authenticate via Google Workspace SSO gated to <code className="text-[#3ad389]">@iar.ac.in</code>. One team per student is strictly enforced.
          </p>
        </div>

        <div className="resend-card p-6 space-y-3">
          <div className="font-mono text-xs text-[#cef79e]">03 // AUTONOMY</div>
          <h3 className="text-lg font-medium text-[#ffffff]">Self-Serve Organizer Tools</h3>
          <p className="text-xs text-[#a1a4a5] leading-relaxed">
            Student clubs publish hackathons, manage capacities, and export 1-click roster CSVs for lab passes and attendance badges.
          </p>
        </div>
      </div>

      {/* Leadership Directory */}
      <div className="space-y-6">
        <div className="space-y-2 pb-4 border-b border-[#292d30]">
          <h2 className="text-2xl font-normal text-[#ffffff] tracking-[-0.03em]">
            Ecosystem Coordinators
          </h2>
          <p className="text-xs text-[#a1a4a5]">
            Student leads and faculty overseeing platform development and hackathon governance.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {leadership.map(member => (
            <div key={member.name} className="resend-card p-5 space-y-3 flex flex-col justify-between">
              <div className="space-y-2">
                <div className="flex items-center justify-between text-[11px] font-mono">
                  <span className="text-[#9281f7]">{member.badge}</span>
                  <span className="text-[#6e727a]">{member.dept}</span>
                </div>
                <h4 className="text-base font-medium text-[#ffffff]">{member.name}</h4>
                <p className="text-xs text-[#a1a4a5] leading-relaxed">
                  {member.bio}
                </p>
              </div>
              <div className="pt-3 border-t border-[#292d30] font-mono text-[11px] text-[#6e727a] truncate">
                {member.email}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Chronological Milestones: Integrated Biosciences Precision Timeline */}
      <div className="space-y-6">
        <div className="space-y-2 pb-4 border-b border-[#292d30]">
          <h2 className="text-2xl font-normal text-[#ffffff] tracking-[-0.03em]">
            Platform Milestones
          </h2>
          <p className="text-xs text-[#a1a4a5]">
            Evolution of the hackathon ecosystem from manual spreadsheets to automated campus grid.
          </p>
        </div>

        <div className="space-y-4">
          {milestones.map((m, idx) => (
            <div
              key={idx}
              className="p-5 rounded-[6px] border border-[#292d30] bg-[#000000] flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:border-[#45494d] transition-colors"
            >
              <div className="flex items-start sm:items-center gap-4">
                <span className="bio-counter">{m.period}</span>
                <div className="space-y-0.5">
                  <h4 className="text-sm font-medium text-[#ffffff]">{m.title}</h4>
                  <p className="text-xs text-[#a1a4a5] max-w-2xl">{m.desc}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Call to Action */}
      <div className="p-8 rounded-[16px] border border-[#292d30] bg-[#000000] flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div className="space-y-1">
          <h3 className="text-xl font-normal text-[#ffffff]">Ready to participate in the next sprint?</h3>
          <p className="text-xs text-[#a1a4a5]">Explore active hackathons or assemble your squad with a 7-character join code.</p>
        </div>
        <button
          onClick={() => setActivePage('home')}
          className="resend-btn-white text-xs whitespace-nowrap"
        >
          <span>Explore Hackathons</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
};
