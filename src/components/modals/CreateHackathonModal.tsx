import React, { useState } from 'react';
import { useHackHub } from '../../context/HackHubContext';
import {
  Calendar,
  X,
  Sparkles,
  Trophy,
  Users,
  MapPin,
  ArrowRight,
  ShieldCheck,
  ShieldAlert
} from 'lucide-react';

export const CreateHackathonModal: React.FC = () => {
  const {
    activeModal,
    setActiveModal,
    createHackathon,
    currentUser,
    switchPersona
  } = useHackHub();

  const [title, setTitle] = useState('');
  const [tagline, setTagline] = useState('');
  const [category, setCategory] = useState<'AI & ML' | 'Full-Stack & Web3' | 'BioTech & Health' | 'Cybersecurity' | 'Open Innovation'>('AI & ML');
  const [venue, setVenue] = useState('Central Computing Complex, Lab 2, IAR Campus');
  const [prizePool, setPrizePool] = useState('₹1,50,000');
  const [minTeamSize, setMinTeamSize] = useState(2);
  const [maxTeamSize, setMaxTeamSize] = useState(4);
  const [bannerUrl, setBannerUrl] = useState('https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=1200');
  const [description, setDescription] = useState('');

  if (activeModal !== 'create-hackathon') return null;

  const isAuthorized = currentUser && (currentUser.role === 'ORGANIZER' || currentUser.role === 'ADMIN');

  if (!isAuthorized) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        <div
          className="fixed inset-0 bg-[#000000]/80 backdrop-blur-md transition-opacity"
          onClick={() => setActiveModal(null)}
        />
        <div className="relative w-full max-w-md bg-[#050505] border border-[#E0442E]/50 rounded-[16px] overflow-hidden z-10 p-6 space-y-6 shadow-2xl">
          <div className="flex items-start justify-between">
            <div className="w-10 h-10 rounded-xl bg-[#E0442E]/10 border border-[#E0442E]/30 flex items-center justify-center text-[#E0442E]">
              <ShieldAlert className="w-5 h-5" />
            </div>
            <button
              onClick={() => setActiveModal(null)}
              className="p-1 rounded-[6px] text-[#A9A49A] hover:text-[#F5F5DC]"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="space-y-2">
            <div className="inline-flex items-center gap-1.5 font-mono text-[10px] text-[#E0442E] px-2 py-0.5 rounded border border-[#E0442E]/30 bg-[#1a0b08]">
              <span>403 FORBIDDEN</span>
              <span>•</span>
              <span>HOST PRIVILEGES REQUIRED</span>
            </div>
            <h3 className="text-lg font-medium text-[#F5F5DC]">
              Publishing Privileges Required
            </h3>
            <p className="text-xs text-[#A9A49A] leading-relaxed">
              Only verified Student Chapter Leads (<span className="text-[#F5F5DC] font-mono">ORGANIZER</span>) and Faculty Advisors (<span className="text-[#F5F5DC] font-mono">ADMIN</span>) can publish new campus hackathons.
            </p>
          </div>

          <div className="p-3 rounded-[8px] bg-[#0D0D0D] border border-[#292624] text-xs font-mono space-y-1">
            <div className="text-[#A9A49A]">Current Identity:</div>
            <div className="text-[#F5F5DC] font-semibold">{currentUser ? currentUser.full_name : 'Anonymous / Guest'}</div>
            <div className="text-[11px] text-[#E0442E]">{currentUser ? `Role: ${currentUser.role} (${currentUser.email})` : 'Not Authenticated'}</div>
          </div>

          <div className="space-y-2 pt-2">
            <button
              onClick={() => {
                switchPersona('sneha');
              }}
              className="w-full py-2.5 px-4 rounded-[6px] bg-[#E0442E] hover:bg-[#FF5140] text-[#F5F5DC] text-xs font-mono transition-colors flex items-center justify-center gap-2"
            >
              <span>Switch to Organizer (Sneha Sharma)</span>
            </button>
            <button
              onClick={() => setActiveModal(null)}
              className="w-full py-2 px-4 rounded-[6px] border border-[#292624] text-xs font-mono text-[#A9A49A] hover:text-[#F5F5DC] hover:border-[#423E3A] transition-colors"
            >
              Dismiss
            </button>
          </div>
        </div>
      </div>
    );
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !currentUser) return;

    const slug = title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

    createHackathon({
      organizer_id: currentUser.id,
      organizer_name: currentUser.full_name,
      organizer_club: 'IAR ACM Student Chapter',
      title: title.trim(),
      slug: slug + '-' + Date.now().toString(36),
      tagline: tagline.trim() || 'Official IAR Campus Hackathon',
      banner_url: bannerUrl,
      description_md: description || `Welcome to ${title}! Build innovative solutions, work with teammates across disciplines, and present to faculty judges.`,
      min_team_size: Number(minTeamSize),
      max_team_size: Number(maxTeamSize),
      reg_deadline: new Date(Date.now() + 7 * 24 * 3600 * 1000).toISOString(),
      start_datetime: new Date(Date.now() + 10 * 24 * 3600 * 1000).toISOString(),
      end_datetime: new Date(Date.now() + 12 * 24 * 3600 * 1000).toISOString(),
      venue: venue,
      prize_pool: prizePool,
      category: category,
      tags: ['CampusHack', 'IAR', category.split(' ')[0], 'Innovation'],
      rules: [
        'Exclusively gated to verified @iar.ac.in accounts.',
        `Team size must be between ${minTeamSize} and ${maxTeamSize} students.`,
        'All work must be authored during the active hackathon sprint window.'
      ],
      schedule: [
        { time: 'Day 1 - 09:00 AM', title: 'Opening & Badge Distribution', description: 'Main Auditorium' },
        { time: 'Day 1 - 10:30 AM', title: 'Hacking Sprint Commences', description: 'Assigned Computer Labs' },
        { time: 'Day 2 - 04:00 PM', title: 'Final Pitching & Demos', description: 'Jury Evaluation' }
      ]
    });

    setActiveModal('organizer-desk');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto">
      <div
        className="fixed inset-0 bg-black/80 backdrop-blur-md transition-opacity"
        onClick={() => setActiveModal(null)}
      />

      <div className="relative w-full max-w-2xl bg-dark-900 border border-indigo-500/30 rounded-3xl shadow-2xl overflow-hidden z-10 animate-in fade-in zoom-in-95 duration-200 my-auto">
        <div className="h-2 w-full bg-gradient-to-r from-indigo-500 via-purple-500 to-amber-500" />

        <div className="p-6">
          <div className="flex items-center justify-between pb-4 border-b border-slate-800">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-indigo-600/20 border border-indigo-500/40 flex items-center justify-center">
                <Calendar className="w-5 h-5 text-indigo-400" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white">Publish New Campus Hackathon</h3>
                <p className="text-xs text-slate-400">
                  Organizer Console • Self-serve event publication
                </p>
              </div>
            </div>
            <button
              onClick={() => setActiveModal(null)}
              className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="mt-5 space-y-4 max-h-[75vh] overflow-y-auto pr-1">
            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1.5">
                Hackathon Title
              </label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. HealthTech Sprint 2026"
                required
                className="w-full bg-dark-800 border border-slate-700 focus:border-indigo-500 rounded-xl px-4 py-2.5 text-sm text-white placeholder:text-slate-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1.5">
                Catchy Tagline
              </label>
              <input
                type="text"
                value={tagline}
                onChange={(e) => setTagline(e.target.value)}
                placeholder="e.g. 36 hours to redesign preventive clinical software"
                className="w-full bg-dark-800 border border-slate-700 focus:border-indigo-500 rounded-xl px-4 py-2.5 text-sm text-white placeholder:text-slate-500 focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1.5">
                  Category Track
                </label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value as any)}
                  className="w-full bg-dark-800 border border-slate-700 focus:border-indigo-500 rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none"
                >
                  <option value="AI & ML">AI & ML</option>
                  <option value="Full-Stack & Web3">Full-Stack & Web3</option>
                  <option value="BioTech & Health">BioTech & Health</option>
                  <option value="Cybersecurity">Cybersecurity</option>
                  <option value="Open Innovation">Open Innovation</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1.5">
                  Total Prize Pool
                </label>
                <input
                  type="text"
                  value={prizePool}
                  onChange={(e) => setPrizePool(e.target.value)}
                  placeholder="e.g. ₹1,50,000"
                  className="w-full bg-dark-800 border border-slate-700 focus:border-indigo-500 rounded-xl px-4 py-2.5 text-sm text-white placeholder:text-slate-500 focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1.5">
                  Min Team Size
                </label>
                <input
                  type="number"
                  min={1}
                  max={5}
                  value={minTeamSize}
                  onChange={(e) => setMinTeamSize(Number(e.target.value))}
                  className="w-full bg-dark-800 border border-slate-700 focus:border-indigo-500 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1.5">
                  Max Team Size
                </label>
                <input
                  type="number"
                  min={1}
                  max={6}
                  value={maxTeamSize}
                  onChange={(e) => setMaxTeamSize(Number(e.target.value))}
                  className="w-full bg-dark-800 border border-slate-700 focus:border-indigo-500 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1.5">
                Campus Venue
              </label>
              <input
                type="text"
                value={venue}
                onChange={(e) => setVenue(e.target.value)}
                placeholder="e.g. Central Auditorium & Lab 1, IAR Gandhinagar"
                className="w-full bg-dark-800 border border-slate-700 focus:border-indigo-500 rounded-xl px-4 py-2.5 text-sm text-white placeholder:text-slate-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1.5">
                Event Description & Tracks
              </label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Detail the problem statements, judging criteria, and mentors..."
                rows={3}
                className="w-full bg-dark-800 border border-slate-700 focus:border-indigo-500 rounded-xl p-3 text-sm text-white placeholder:text-slate-500 focus:outline-none"
              />
            </div>

            <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-800">
              <button
                type="button"
                onClick={() => setActiveModal(null)}
                className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-400 hover:text-white"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg shadow-indigo-600/30 transition-all"
              >
                <span>Publish Event</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};
