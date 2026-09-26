import React, { useState, useEffect } from 'react';
import { 
  Copy, 
  Check, 
  CheckCircle2, 
  ShieldCheck, 
  Plus,
  Clock
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface HeroSquadRadarProps {
  onOpenCreateTeam?: () => void;
  onOpenJoinCode?: () => void;
}

export const HeroSquadRadar: React.FC<HeroSquadRadarProps> = ({
  onOpenCreateTeam,
  onOpenJoinCode
}) => {
  const [copiedCode, setCopiedCode] = useState(false);
  const [joinedSlot4, setJoinedSlot4] = useState(false);
  const [guestName, setGuestName] = useState('');
  const [isInputtingName, setIsInputtingName] = useState(false);

  // Live countdown
  const [timeLeft, setTimeLeft] = useState({
    days: 4,
    hours: 14,
    minutes: 38,
    seconds: 45
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
        if (prev.minutes > 0) return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        if (prev.hours > 0) return { ...prev, hours: prev.hours - 1, minutes: 59, seconds: 59 };
        return { ...prev, days: Math.max(0, prev.days - 1), hours: 23, minutes: 59, seconds: 59 };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleCopy = (code: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(true);
    confetti({
      particleCount: 25,
      spread: 45,
      origin: { y: 0.6 },
      colors: ['#E0442E', '#FF5140', '#F5F5DC', '#6FAF7B']
    });
    setTimeout(() => setCopiedCode(false), 2000);
  };

  const handleClaimSlot = () => {
    setJoinedSlot4(true);
    setIsInputtingName(false);
    confetti({
      particleCount: 50,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#E0442E', '#6FAF7B', '#F5F5DC']
    });
  };

  const pad = (n: number) => n.toString().padStart(2, '0');

  return (
    <div className="relative rounded-[16px] border border-[#292624] bg-[#0D0D0D]/95 backdrop-blur-xl shadow-2xl overflow-hidden transition-all duration-300 hover:border-[#423E3A]">
      {/* Resend Top Bar */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-[#292624] bg-[#080808]">
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-[#292624]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#292624]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#292624]" />
          </div>
          <span className="text-[11px] font-mono text-[#A9A49A] ml-1">
            mission_control.iar.hud
          </span>
        </div>

        {/* Realtime Status Indicator */}
        <div className="flex items-center gap-2 font-mono text-xs">
          <span className="flex items-center gap-1.5 px-2.5 py-1 rounded-[4px] bg-[#140A08] border border-[#E0442E]/30 text-[#6FAF7B] text-[11px]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#6FAF7B] animate-pulse" />
            <span>CAMPUS RADAR ACTIVE</span>
          </span>
        </div>
      </div>

      <div className="p-5 space-y-5">
        {/* Active Hackathon Header Banner */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#292624]/70">
          <div>
            <div className="flex items-center gap-2">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#6FAF7B] opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#6FAF7B]" />
              </span>
              <span className="text-[11px] font-mono uppercase tracking-wider text-[#6FAF7B]">
                Live Hackathon
              </span>
              <span className="text-[#292624]">•</span>
              <span className="text-xs font-mono text-[#A9A49A]">Campus Round 1</span>
            </div>
            <h3 className="text-lg font-medium text-[#F5F5DC] mt-1 tracking-tight">
              IAR InnoThon 2026
            </h3>
          </div>

          {/* Countdown HUD */}
          <div className="text-right">
            <div className="text-[10px] font-mono text-[#A9A49A] uppercase flex items-center justify-end gap-1">
              <Clock className="w-3 h-3 text-[#E0442E]" />
              <span>Roster Lock In</span>
            </div>
            <div className="font-mono text-sm font-semibold text-[#F5F5DC] tracking-wider mt-0.5">
              {pad(timeLeft.days)}d : {pad(timeLeft.hours)}h : {pad(timeLeft.minutes)}m : {pad(timeLeft.seconds)}s
            </div>
          </div>
        </div>

        {/* Featured Squad Showcase */}
        <div className="rounded-[10px] border border-[#292624] bg-[#050505] p-4 space-y-3.5">
          <div className="flex items-center justify-between">
            <div>
              <span className="text-[10px] font-mono uppercase tracking-wider text-[#E0442E]">
                Target Squad
              </span>
              <div className="text-sm font-medium text-[#F5F5DC] flex items-center gap-2">
                <span>Sentinels of Turing</span>
                <span className="px-1.5 py-0.5 rounded text-[10px] font-mono bg-[#140A08] text-[#E0442E] border border-[#E0442E]/30">
                  3/4 Members
                </span>
              </div>
            </div>

            {/* Instant 7-char Code with Copy Button */}
            <div className="flex items-center gap-1.5">
              <div className="px-2.5 py-1 rounded-[6px] bg-[#0D0D0D] border border-[#292624] font-mono text-xs font-semibold text-[#E0442E] tracking-wider">
                IAR2048
              </div>
              <button
                type="button"
                onClick={() => handleCopy('IAR2048')}
                className="p-1.5 rounded-[6px] border border-[#292624] bg-[#141414] hover:bg-[#202020] text-[#A9A49A] hover:text-[#F5F5DC] transition-colors"
                title="Copy Join Code"
              >
                {copiedCode ? (
                  <Check className="w-3.5 h-3.5 text-[#6FAF7B]" />
                ) : (
                  <Copy className="w-3.5 h-3.5" />
                )}
              </button>
            </div>
          </div>

          {/* Roster Slots Grid */}
          <div className="space-y-2">
            {/* Member 1: Leader */}
            <div className="flex items-center justify-between p-2 rounded-[6px] bg-[#0D0D0D] border border-[#292624] text-xs">
              <div className="flex items-center gap-2.5">
                <div className="w-6 h-6 rounded-full bg-[#1a0b08] border border-[#E0442E]/40 flex items-center justify-center font-mono text-[10px] text-[#E0442E]">
                  RG
                </div>
                <div>
                  <div className="text-[#F5F5DC] font-medium flex items-center gap-1.5">
                    <span>Rohan Gupta</span>
                    <span className="text-[10px] font-mono text-[#E0442E] bg-[#E0442E]/10 px-1 rounded">
                      LEAD
                    </span>
                  </div>
                  <div className="text-[11px] font-mono text-[#A9A49A]">rohan.g@iar.ac.in</div>
                </div>
              </div>
              <div className="text-right">
                <span className="text-[11px] text-[#A9A49A]">AI Architect</span>
                <div className="text-[10px] font-mono text-[#6FAF7B] flex items-center justify-end gap-1">
                  <CheckCircle2 className="w-2.5 h-2.5" />
                  <span>Verified</span>
                </div>
              </div>
            </div>

            {/* Member 2 */}
            <div className="flex items-center justify-between p-2 rounded-[6px] bg-[#0D0D0D] border border-[#292624] text-xs">
              <div className="flex items-center gap-2.5">
                <div className="w-6 h-6 rounded-full bg-[#141414] border border-[#292624] flex items-center justify-center font-mono text-[10px] text-[#F5F5DC]">
                  AP
                </div>
                <div>
                  <div className="text-[#F5F5DC] font-medium">Aarav Patel</div>
                  <div className="text-[11px] font-mono text-[#A9A49A]">aarav.p@iar.ac.in</div>
                </div>
              </div>
              <div className="text-right">
                <span className="text-[11px] text-[#A9A49A]">Frontend & 3D</span>
                <div className="text-[10px] font-mono text-[#6FAF7B] flex items-center justify-end gap-1">
                  <CheckCircle2 className="w-2.5 h-2.5" />
                  <span>Verified</span>
                </div>
              </div>
            </div>

            {/* Member 3 */}
            <div className="flex items-center justify-between p-2 rounded-[6px] bg-[#0D0D0D] border border-[#292624] text-xs">
              <div className="flex items-center gap-2.5">
                <div className="w-6 h-6 rounded-full bg-[#141414] border border-[#292624] flex items-center justify-center font-mono text-[10px] text-[#F5F5DC]">
                  DS
                </div>
                <div>
                  <div className="text-[#F5F5DC] font-medium">Diya Sharma</div>
                  <div className="text-[11px] font-mono text-[#A9A49A]">diya.s@iar.ac.in</div>
                </div>
              </div>
              <div className="text-right">
                <span className="text-[11px] text-[#A9A49A]">Backend & Data</span>
                <div className="text-[10px] font-mono text-[#6FAF7B] flex items-center justify-end gap-1">
                  <CheckCircle2 className="w-2.5 h-2.5" />
                  <span>Verified</span>
                </div>
              </div>
            </div>

            {/* Member 4: Interactive Slot */}
            {joinedSlot4 ? (
              <div className="flex items-center justify-between p-2 rounded-[6px] bg-[#0c140e] border border-[#6FAF7B]/40 text-xs animate-in fade-in duration-300">
                <div className="flex items-center gap-2.5">
                  <div className="w-6 h-6 rounded-full bg-[#132817] border border-[#6FAF7B] flex items-center justify-center font-mono text-[10px] text-[#6FAF7B]">
                    ✓
                  </div>
                  <div>
                    <div className="text-[#F5F5DC] font-medium flex items-center gap-1.5">
                      <span>{guestName || 'You (Visiting Student)'}</span>
                      <span className="text-[10px] font-mono text-[#6FAF7B] bg-[#6FAF7B]/10 px-1 rounded">
                        JOINED
                      </span>
                    </div>
                    <div className="text-[11px] font-mono text-[#A9A49A]">
                      {guestName ? `${guestName.toLowerCase().replace(/\s+/g, '')}@iar.ac.in` : 'student@iar.ac.in'}
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <span className="text-[11px] text-[#6FAF7B] font-medium">Squad Ready (4/4)</span>
                  <button
                    type="button"
                    onClick={() => setJoinedSlot4(false)}
                    className="block text-[10px] font-mono text-[#A9A49A] hover:text-[#FF5140] ml-auto transition-colors"
                  >
                    Reset Slot
                  </button>
                </div>
              </div>
            ) : isInputtingName ? (
              <div className="p-2 rounded-[6px] bg-[#080808] border border-[#E0442E] flex items-center gap-2">
                <input
                  type="text"
                  value={guestName}
                  onChange={(e) => setGuestName(e.target.value)}
                  placeholder="Enter your name..."
                  autoFocus
                  className="flex-1 bg-transparent text-xs text-[#F5F5DC] font-mono placeholder:text-[#68635B] outline-none"
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') handleClaimSlot();
                  }}
                />
                <button
                  type="button"
                  onClick={handleClaimSlot}
                  className="px-2.5 py-1 rounded bg-[#E0442E] text-[#F5F5DC] text-[11px] font-mono font-medium hover:bg-[#FF5140] transition-colors"
                >
                  Lock Slot
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setIsInputtingName(true)}
                className="w-full flex items-center justify-between p-2 rounded-[6px] border border-dashed border-[#292624] hover:border-[#E0442E] hover:bg-[#E0442E]/5 transition-all text-xs group"
              >
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded-full border border-dashed border-[#423E3A] group-hover:border-[#E0442E] flex items-center justify-center text-[#A9A49A] group-hover:text-[#E0442E] transition-colors">
                    <Plus className="w-3 h-3" />
                  </div>
                  <span className="font-mono text-[11px] text-[#A9A49A] group-hover:text-[#F5F5DC] transition-colors">
                    Open Slot 4 // Click to Test Instant Join
                  </span>
                </div>
                <span className="font-mono text-[10px] text-[#E0442E] opacity-0 group-hover:opacity-100 transition-opacity">
                  TEST INTERACTION &rarr;
                </span>
              </button>
            )}
          </div>
        </div>

        {/* Institutional Guardrails Footer Indicator */}
        <div className="pt-1 flex items-center justify-between text-[11px] font-mono text-[#A9A49A] border-t border-[#292624]/60">
          <div className="flex items-center gap-1.5 text-[#6FAF7B]">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>FR-3.2 One-Team Rule Enforced</span>
          </div>
          <span className="text-[#68635B]">IAR PROTOCOL V2.6</span>
        </div>
      </div>
    </div>
  );
};
