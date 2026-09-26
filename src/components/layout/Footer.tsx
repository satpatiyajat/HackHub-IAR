import React from 'react';
import { useHackHub, PageRoute } from '../../context/HackHubContext';
import { ArrowUpRight } from 'lucide-react';

export const Footer: React.FC = () => {
  const { setActivePage } = useHackHub();

  const handleNavigate = (page: PageRoute) => {
    setActivePage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-[#292624] bg-[#050505] text-[#A9A49A] text-xs w-full">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-5 sm:py-8 md:py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-5 sm:gap-8 pb-4 sm:pb-8 md:pb-10 border-b border-[#292624]">
          {/* Brand & Purpose */}
          <div className="col-span-2 space-y-2 sm:space-y-3">
            <div className="flex items-center">
              <span className="font-semibold text-sm text-[#F5F5DC] tracking-tight">
                HackHub <span className="text-[11px] font-mono text-[#E0442E] font-medium">x IAR</span>
              </span>
            </div>
            <p className="text-[#A9A49A] text-xs leading-relaxed max-w-sm">
              The unified hackathon ecosystem for the Institute of Advanced Research, Gandhinagar. Designed for frictionless team formation, domain-authenticated matchmaking, and automated roster validation.
            </p>
            <div className="font-mono text-[10px] sm:text-[11px] text-[#68635B] pt-0.5">
              CAMPUS NODE // GANDHINAGAR-CENTRAL • KOBA 382007
            </div>
          </div>

          {/* Platform Navigation */}
          <div className="space-y-2 sm:space-y-2.5">
            <p className="font-mono text-[10px] sm:text-[11px] text-[#F5F5DC] uppercase tracking-wider">Platform</p>
            <ul className="space-y-1.5 sm:space-y-2 text-[#A9A49A]">
              <li>
                <button
                  onClick={() => handleNavigate('hackathons')}
                  className="hover:text-[#E0442E] transition-colors"
                >
                  Hackathons Directory
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNavigate('mission-control')}
                  className="hover:text-[#E0442E] transition-colors"
                >
                  Mission Control
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNavigate('matchmaking')}
                  className="hover:text-[#E0442E] transition-colors"
                >
                  Peer Matchmaking
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNavigate('services')}
                  className="hover:text-[#E0442E] transition-colors"
                >
                  Platform Services
                </button>
              </li>
            </ul>
          </div>

          {/* Governance & Institutional Links */}
          <div className="space-y-2 sm:space-y-2.5">
            <p className="font-mono text-[10px] sm:text-[11px] text-[#F5F5DC] uppercase tracking-wider">Institutional</p>
            <ul className="space-y-1.5 sm:space-y-2 text-[#A9A49A]">
              <li>
                <button
                  onClick={() => handleNavigate('privacy')}
                  className="hover:text-[#E0442E] transition-colors"
                >
                  Privacy Policy
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNavigate('terms')}
                  className="hover:text-[#E0442E] transition-colors"
                >
                  Terms of Service
                </button>
              </li>
              <li>
                <a
                  href="https://iar.ac.in"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 hover:text-[#E0442E] transition-colors"
                >
                  <span>iar.ac.in</span>
                  <ArrowUpRight className="w-3 h-3 text-[#68635B]" />
                </a>
              </li>
              <li className="font-mono text-[10px] text-[#68635B] pt-0.5">
                AUTH: @iar.ac.in SSO REQUIRED
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar in Cream + Red Style */}
        <div className="pt-3 sm:pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2.5 sm:gap-4 font-mono text-[10px] sm:text-[11px] text-[#68635B]">
          <div>
            © {new Date().getFullYear()} Institute of Advanced Research. All rights reserved.
          </div>
          <div className="flex items-center gap-3 sm:gap-4">
            <span className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#6FAF7B]" />
              <span className="text-[#A9A49A]">All campus services operational</span>
            </span>
            <span className="text-[#292624]">|</span>
            <span className="text-[#E0442E]">IAR-CREAM-RED-V1</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
