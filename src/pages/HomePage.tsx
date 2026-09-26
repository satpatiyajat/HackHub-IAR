import React, { useState, useEffect, useRef } from 'react';
import { useHackHub } from '../context/HackHubContext';
import {
  KeyRound,
  Users,
  ArrowRight,
  AlertCircle,
  ChevronRight,
  ChevronDown,
  Sparkles,
  Trophy,
  ShieldCheck,
  CheckCircle2,
  Terminal,
  Zap,
  Code2
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { AmbientHeroBackground } from '../components/3d/AmbientHeroBackground';
import { RealtimeSignature } from '../components/home/RealtimeSignature';
import { Footer } from '../components/layout/Footer';

export const HomePage: React.FC = () => {
  const {
    hackathons,
    setSelectedHackathon,
    setActiveModal,
    setPreselectedHackathonId,
    joinTeamWithCode,
    matchmakingPosts
  } = useHackHub();

  // Screen 1: Quick Join Code State
  const [quickCode, setQuickCode] = useState('');
  const [quickCodeError, setQuickCodeError] = useState<string | null>(null);

  // Screen 2: Selected Sprint State
  const [selectedSprintIndex, setSelectedSprintIndex] = useState(0);

  // Screen 3: Squad Genesis Live State
  const [squadName, setSquadName] = useState('Quantum Nexus');
  const [previewCode, setPreviewCode] = useState('IAR2048');

  // Active Screen Tracking for Stepper (2 Screens: 01 Gateway / 02 Platform)
  const [activeScreen, setActiveScreen] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  const screens = [
    { id: 'screen-1', label: '01 / Gateway', title: 'Join Code' },
    { id: 'screen-2', label: '02 / Platform', title: 'Platform Arena' },
  ];

  // Screen 1: Handle Quick Join
  const handleQuickJoin = (e: React.FormEvent) => {
    e.preventDefault();
    setQuickCodeError(null);
    if (!quickCode.trim()) {
      setQuickCodeError('Please input a 7-character join code.');
      return;
    }

    const clean = quickCode.trim().replace(/[-\s]/g, '').toUpperCase();
    const isValid = /^IAR\d{4}$/.test(clean);
    if (!isValid) {
      setQuickCodeError('Code format: "IAR" + 4 digits (e.g. IAR2048, IAR8192)');
      return;
    }

    const res = joinTeamWithCode(clean, 'Full Stack Engineer');
    if (res.success) {
      try {
        confetti({
          particleCount: 90,
          spread: 75,
          origin: { y: 0.6 },
          colors: ['#E0442E', '#FF5140', '#F5F5DC', '#6FAF7B']
        });
      } catch (err) {}
      setQuickCode('');
    } else {
      setQuickCodeError(res.message || 'Unable to join team.');
    }
  };

  const scrollToScreen = (index: number) => {
    if (containerRef.current) {
      const height = containerRef.current.clientHeight;
      containerRef.current.scrollTo({
        top: index * height,
        behavior: 'smooth',
      });
    } else {
      const el = document.getElementById(`screen-${index + 1}`);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  // Scroll and Intersection observer to smoothly coordinate active screen transitions
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && entry.intersectionRatio >= 0.25) {
            const id = entry.target.id;
            const idx = parseInt(id.replace('screen-', ''), 10) - 1;
            if (!isNaN(idx)) {
              setActiveScreen(idx);
            }
          }
        });
      },
      {
        root: container,
        threshold: [0.1, 0.25, 0.5],
      }
    );

    screens.forEach((_, idx) => {
      const el = document.getElementById(`screen-${idx + 1}`);
      if (el) observer.observe(el);
    });

    const handleScroll = () => {
      const scrollPos = container.scrollTop;
      const height = container.clientHeight || window.innerHeight || 800;
      const index = scrollPos < height * 0.45 ? 0 : 1;
      setActiveScreen(index);
    };

    container.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      observer.disconnect();
      container.removeEventListener('scroll', handleScroll);
    };
  }, [screens.length]);

  // Keyboard navigation for effortless screen transitions
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (['INPUT', 'TEXTAREA'].includes((e.target as HTMLElement)?.tagName)) {
        return;
      }
      if (e.key === 'ArrowDown' || e.key === 'PageDown') {
        e.preventDefault();
        scrollToScreen(Math.min(screens.length - 1, activeScreen + 1));
      } else if (e.key === 'ArrowUp' || e.key === 'PageUp') {
        e.preventDefault();
        scrollToScreen(Math.max(0, activeScreen - 1));
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeScreen, screens.length]);

  const activeSprint = hackathons[selectedSprintIndex] || hackathons[0];

  return (
    <div
      ref={containerRef}
      className="relative h-[100dvh] w-full snap-y snap-proximity overflow-y-auto overflow-x-hidden scroll-smooth bg-[#050505] text-[#F5F5DC] overscroll-y-none no-scrollbar"
    >
      {/* Brand Identity Anchor (Top Left of screen) */}
      <div className="fixed top-2 left-3 sm:top-2 sm:left-6 z-50 pointer-events-auto">
        <div className="inline-flex items-center gap-2 px-2 py-1 rounded-lg bg-transparent transition-all duration-300 group select-none">
          <span className="text-sm sm:text-base font-semibold tracking-tight text-[#F5F5DC] flex items-center gap-1.5">
            HackHub
            <span className="text-[#E0442E] font-mono text-xs sm:text-[13px] font-medium tracking-wider">x IAR</span>
          </span>
          <span className="w-1.5 h-1.5 rounded-full bg-[#6FAF7B] animate-pulse" />
        </div>
      </div>


      {/* ============================================================ */}
      {/* SCREEN 1: THE GATEWAY (ONE ASK: ENTER 7-CHAR SQUAD CODE)      */}
      {/* ============================================================ */}
      <section
        id="screen-1"
        className="relative h-[100dvh] w-full snap-start snap-always flex flex-col justify-center items-center px-4 sm:px-6 z-10 overflow-hidden"
      >
        {/* Animated 3D Spatial Canvas (Restricted Exclusively to Screen 1) */}
        <div className="absolute inset-0 pointer-events-none -z-10">
          <AmbientHeroBackground />
        </div>
        <div
          className={`relative z-20 max-w-3xl mx-auto text-center space-y-7 pointer-events-auto transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] transform will-change-transform ${
            activeScreen === 0
              ? 'opacity-100 translate-y-0 scale-100'
              : 'opacity-10 translate-y-10 scale-[0.97] pointer-events-none'
          }`}
        >
          {/* Announcement Badge */}
          <div
            onClick={() => scrollToScreen(1)}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[#292624] text-xs font-mono text-[#F5F5DC] hover:border-[#E0442E] transition-colors cursor-pointer bg-[#0D0D0D]/80 backdrop-blur-md"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#6FAF7B]" />
            <span className="text-[#A9A49A]">Campus Sprint 2026</span>
            <span className="text-[#292624]">|</span>
            <span className="text-[#E0442E] font-medium">Instant Enrollment</span>
            <ChevronRight className="w-3.5 h-3.5 text-[#A9A49A]" />
          </div>

          {/* Single Focused Headline */}
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-normal text-[#F5F5DC] tracking-[-0.05em] leading-[1.05]">
            The hackathon layer <br />
            <span className="text-[#A9A49A]">for modern builders.</span>
          </h1>

          <p className="text-sm sm:text-base text-[#A9A49A] max-w-xl mx-auto leading-relaxed">
            Enter your team's 7-character code to immediately lock into the active campus roster.
          </p>

          {/* THE ONE ASK: Instant Join Console */}
          <form onSubmit={handleQuickJoin} className="pt-2 max-w-md mx-auto">
            <div className="p-1 rounded-[8px] border border-[#292624] bg-[#0D0D0D]/85 backdrop-blur-md shadow-2xl flex items-center justify-between hover:border-[#E0442E]/70 transition-colors">
              <div className="flex items-center gap-2 pl-3 flex-1 min-w-0">
                <span className="font-mono text-xs text-[#E0442E] whitespace-nowrap flex-shrink-0 select-none">CODE &gt;</span>
                <input
                  type="text"
                  value={quickCode}
                  onChange={(e) => {
                    setQuickCode(e.target.value.toUpperCase());
                    setQuickCodeError(null);
                  }}
                  placeholder="IAR2048"
                  maxLength={7}
                  className="w-full bg-transparent font-mono text-sm uppercase text-[#F5F5DC] placeholder:text-[#68635B] outline-none"
                />
              </div>
              <button
                type="submit"
                className="px-4 py-2 rounded-[6px] bg-[#E0442E] text-[#F5F5DC] text-xs font-mono font-medium hover:bg-[#FF5140] transition-colors flex items-center gap-1.5 shadow-lg shadow-[#E0442E]/20 flex-shrink-0 whitespace-nowrap"
              >
                <span>Join Squad</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
            {quickCodeError && (
              <p className="text-xs font-mono text-[#FF5140] mt-2 pl-1 flex items-center justify-center gap-1.5">
                <AlertCircle className="w-3.5 h-3.5" />
                <span>{quickCodeError}</span>
              </p>
            )}
          </form>
        </div>

        {/* Real-time Animated Signature in background corner */}
        <RealtimeSignature />

        {/* Screen 1 Prompt to Scroll to Screen 2 (Desktop only, hidden on mobile) */}
        <button
          onClick={() => scrollToScreen(1)}
          className="hidden sm:flex absolute bottom-6 left-1/2 -translate-x-1/2 z-20 items-center gap-2 text-xs font-mono text-[#A9A49A] hover:text-[#F5F5DC] transition-colors whitespace-nowrap"
        >
          <span>01 / 02 • Explore Platform Arena</span>
          <ChevronDown className="w-3.5 h-3.5 animate-bounce" />
        </button>
      </section>

      {/* ============================================================ */}
      {/* SCREEN 2: PLATFORM ARENA (COMBINED ECOSYSTEM & FOOTER)       */}
      {/* ============================================================ */}
      <section
        id="screen-2"
        className="relative min-h-[100dvh] w-full snap-start flex flex-col justify-between z-10 bg-[#050505]"
      >
        <div className="max-w-5xl w-full mx-auto px-4 sm:px-6 py-12 sm:py-20 space-y-16 sm:space-y-24">
          {/* SECTION A: CHOOSE SPRINT */}
          <div className="space-y-6 sm:space-y-8 text-center">
            <div className="space-y-2 sm:space-y-3">
              <div className="flex items-center justify-center gap-2">
                <span className="bio-counter">02 / SPRINTS</span>
                <span className="font-mono text-xs text-[#A9A49A]">ACTIVE CAMPUS TRACKS</span>
              </div>
              <h2 className="text-3xl sm:text-5xl font-normal text-[#F5F5DC] tracking-[-0.04em]">
                Select your innovation arena.
              </h2>
              <p className="text-xs sm:text-sm text-[#A9A49A] max-w-lg mx-auto">
                Choose a track to view competition dossiers, prize pools, and eligibility rules.
              </p>
            </div>

            {/* Sprints 3-Column Grid or Clean Empty State */}
            {hackathons.length === 0 ? (
              <div className="p-8 rounded-xl border border-[#292624] bg-[#0D0D0D]/60 max-w-md mx-auto space-y-3">
                <p className="text-sm text-[#F5F5DC] font-medium">No Active Campus Sprints</p>
                <p className="text-xs text-[#A9A49A] leading-relaxed">
                  There are currently no active hackathons scheduled. Verified organizers can host and publish new sprints from the directory.
                </p>
              </div>
            ) : (
              <>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-left max-w-4xl mx-auto">
                  {hackathons.slice(0, 3).map((hack, idx) => {
                    const isSelected = selectedSprintIndex === idx;
                    return (
                      <div
                        key={hack.id}
                        onClick={() => setSelectedSprintIndex(idx)}
                        className={`p-5 rounded-xl border transition-all cursor-pointer flex flex-col justify-between ${
                          isSelected
                            ? 'border-[#E0442E] bg-[#0D0D0D] shadow-xl shadow-[#E0442E]/10 ring-1 ring-[#E0442E]/50'
                            : 'border-[#292624] bg-[#0D0D0D]/60 hover:border-[#423E3A]'
                        }`}
                      >
                        <div className="space-y-3">
                          <div className="flex items-center justify-between text-[11px] font-mono">
                            <span className="text-[#A9A49A]">{hack.category}</span>
                            <span className="text-[#6FAF7B] flex items-center gap-1">
                              <span className="w-1.5 h-1.5 rounded-full bg-[#6FAF7B]" />
                              LIVE
                            </span>
                          </div>
                          <h3 className="font-medium text-[#F5F5DC] text-base leading-snug">
                            {hack.title}
                          </h3>
                          <p className="text-xs text-[#A9A49A] line-clamp-2 leading-relaxed">
                            {hack.tagline}
                          </p>
                        </div>
                        <div className="pt-4 mt-4 border-t border-[#292624]/60 flex items-center justify-between text-xs font-mono">
                          <span className="text-[#A9A49A]/80">POOL:</span>
                          <span className="text-[#F5F5DC] font-medium">{hack.prize_pool}</span>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Dossier Action Button */}
                {activeSprint && (
                  <div className="pt-2">
                    <button
                      onClick={() => setSelectedHackathon(activeSprint)}
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#F5F5DC] text-[#050505] text-xs font-mono font-semibold hover:bg-[#E0442E] hover:text-[#F5F5DC] transition-all shadow-xl"
                    >
                      <span>View Dossier for {activeSprint.title}</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                )}
              </>
            )}
          </div>

          {/* SECTION B: ASSEMBLE SQUAD */}
          <div className="space-y-6 sm:space-y-8 text-center max-w-2xl mx-auto">
            <div className="space-y-2 sm:space-y-3">
              <div className="flex items-center justify-center gap-2">
                <span className="bio-counter">03 / FORMATION</span>
                <span className="font-mono text-xs text-[#A9A49A]">SQUAD PROTOCOL</span>
              </div>
              <h2 className="text-3xl sm:text-5xl font-normal text-[#F5F5DC] tracking-[-0.04em]">
                Lead your innovation squad.
              </h2>
              <p className="text-xs sm:text-sm text-[#A9A49A] max-w-md mx-auto">
                Register your team name and instantly generate a 7-character code to share with campus peers.
              </p>
            </div>

            {/* Interactive Squad Preview Card */}
            <div className="p-5 sm:p-6 rounded-2xl border border-[#292624] bg-[#0D0D0D]/85 backdrop-blur-xl shadow-2xl text-left space-y-4 sm:space-y-5">
              <div className="space-y-2">
                <label className="block text-xs font-mono text-[#A9A49A]">
                  DESIRED SQUAD NAME
                </label>
                <input
                  type="text"
                  value={squadName}
                  onChange={(e) => {
                    setSquadName(e.target.value);
                    setPreviewCode(`IAR${Math.floor(1000 + Math.random() * 9000)}`);
                  }}
                  placeholder="e.g. Neural Vanguard"
                  className="w-full bg-[#050505] border border-[#292624] focus:border-[#E0442E] text-[#F5F5DC] rounded-lg px-4 py-2.5 text-sm font-medium outline-none transition-colors"
                />
              </div>

              <div className="p-4 rounded-lg bg-[#050505] border border-[#292624] flex items-center justify-between">
                <div>
                  <span className="text-[10px] font-mono text-[#A9A49A] block">
                    AUTO-GENERATED JOIN CODE
                  </span>
                  <span className="font-mono text-xl text-[#E0442E] font-bold tracking-widest">
                    {previewCode}
                  </span>
                </div>
                <div className="flex items-center gap-1.5 text-xs font-mono text-[#6FAF7B]">
                  <ShieldCheck className="w-4 h-4" />
                  <span>FR-3.2 VERIFIED</span>
                </div>
              </div>

              {/* Action Button */}
              <button
                onClick={() => {
                  setPreselectedHackathonId(hackathons[0]?.id);
                  setActiveModal('create-team');
                }}
                className="w-full py-3 rounded-lg bg-[#E0442E] text-[#F5F5DC] text-xs font-mono font-medium hover:bg-[#FF5140] transition-colors flex items-center justify-center gap-2 shadow-lg shadow-[#E0442E]/20"
              >
                <span>Initialize Squad &amp; Claim Code</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* SECTION C: TALENT RADAR */}
          <div className="space-y-6 sm:space-y-8 text-center max-w-3xl mx-auto">
            <div className="space-y-2 sm:space-y-3">
              <div className="flex items-center justify-center gap-2">
                <span className="bio-counter">04 / TALENT</span>
                <span className="font-mono text-xs text-[#A9A49A]">CAMPUS PEER RADAR</span>
              </div>
              <h2 className="text-3xl sm:text-5xl font-normal text-[#F5F5DC] tracking-[-0.04em]">
                Find your missing co-builders.
              </h2>
              <p className="text-xs sm:text-sm text-[#A9A49A] max-w-lg mx-auto">
                Looking for a frontend specialist, AI hacker, or bioinformatics lead? Post your profile to connect across campus labs.
              </p>
            </div>

            {/* Interactive Peer Profiles Preview or Empty State */}
            {matchmakingPosts.length === 0 ? (
              <div className="p-8 rounded-xl border border-[#292624] bg-[#0D0D0D]/60 max-w-md mx-auto space-y-3">
                <p className="text-sm text-[#F5F5DC] font-medium">Talent Radar Standby</p>
                <p className="text-xs text-[#A9A49A] leading-relaxed">
                  No peer matchmaking profiles active yet. Be the first builder to broadcast your skills across campus!
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-left max-w-2xl mx-auto">
                {matchmakingPosts.slice(0, 2).map((post) => (
                  <div
                    key={post.post_id || post.id}
                    className="p-4 rounded-xl border border-[#292624] bg-[#0D0D0D]/70 space-y-2.5 text-xs"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-medium text-[#F5F5DC]">{post.user_name}</span>
                      <span className="text-[10px] font-mono px-1.5 py-0.5 rounded border border-[#E0442E]/30 text-[#FF5140] bg-[#E0442E]/10">
                        {post.type === 'LOOKING_TEAM' ? 'SOLO HACKER' : 'RECRUITING'}
                      </span>
                    </div>
                    <p className="text-xs text-[#A9A49A] line-clamp-2">
                      "{post.bio}"
                    </p>
                    <div className="flex flex-wrap gap-1 pt-1">
                      {post.skills.slice(0, 3).map((s, idx) => (
                        <span
                          key={idx}
                          className="px-2 py-0.5 rounded bg-[#050505] border border-[#292624] text-[10px] font-mono text-[#A9A49A]"
                        >
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Action Button */}
            <div className="pt-2">
              <button
                onClick={() => setActiveModal('post-matchmaking')}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#E0442E] text-[#F5F5DC] text-xs font-mono font-medium hover:bg-[#FF5140] transition-colors shadow-xl shadow-[#E0442E]/20"
              >
                <span>Publish Your Matchmaking Profile</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* SECTION D: INSTITUTIONAL FOOTER */}
        <div className="pb-16 md:pb-0">
          <Footer />
        </div>
      </section>
    </div>
  );
};
