import React, { useState } from 'react';
import { useHackHub } from '../context/HackHubContext';
import {
  Mail,
  MapPin,
  Clock,
  Send,
  CheckCircle2,
  ChevronDown,
  ArrowRight
} from 'lucide-react';

export const ContactPage: React.FC = () => {
  const { currentUser, showToast } = useHackHub();

  const [name, setName] = useState(currentUser?.full_name || '');
  const [email, setEmail] = useState(currentUser?.email || '');
  const [topic, setTopic] = useState<'student_support' | 'club_onboarding' | 'sponsor' | 'bug'>('student_support');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message) return;

    setSubmitted(true);
    showToast('Inquiry logged into IAR Campus Dispatch Queue.', 'success');
  };

  const faqs = [
    {
      q: 'Can a student register for multiple teams in the same hackathon?',
      a: 'No. Per FR-3.2 and university integrity rules, each student is strictly restricted to one team per hackathon. Attempting to enter another join code triggers an atomic rejection.'
    },
    {
      q: 'What exact format must team join codes follow?',
      a: 'All team join codes are strictly formatted as "IAR" followed by 4 digits without hyphen (e.g. IAR2048, IAR8192). You can input or share this code with teammates for 1-click roster assembly.'
    },
    {
      q: 'What occurs if a team is below minimum capacity when cutoff hits?',
      a: 'If your team has fewer than the mandated minimum members (e.g. 2 members for HackAI or 3 for BioTech Genesis) when registration expires, your status shifts to "Ineligible: Minimum Size Not Met". Use the Matchmaking board to find teammates before cutoff.'
    },
    {
      q: 'How do campus clubs gain Organizer Console privileges?',
      a: 'Club leads (ACM, IEEE, GDG, Biotech Society) can request Organizer Console access through this dispatch form. Once approved by faculty coordinators, you can publish events and export validated attendance CSVs.'
    },
    {
      q: 'Can non-IAR students or guests participate in MVP v1.0?',
      a: 'Phase 1 MVP is strictly gated to @iar.ac.in Google Workspace accounts. Phase 3 roadmap will introduce whitelisted cross-college guest passes for inter-university competitions.'
    }
  ];

  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-12 md:py-16 space-y-20">
      {/* Header */}
      <div className="space-y-4 max-w-3xl">
        <div className="flex items-center gap-2">
          <span className="bio-counter">04 / DISPATCH</span>
          <span className="font-mono text-xs text-[#a1a4a5]">CAMPUS SUPPORT & ONBOARDING</span>
        </div>
        <h1 className="text-4xl sm:text-5xl font-normal text-[#ffffff] tracking-[-0.05em] leading-tight">
          Campus dispatch & inquiries.
        </h1>
        <p className="text-base text-[#a1a4a5] leading-relaxed">
          Need assistance joining a squad, requesting club organizer credentials, or integrating lab resources? Reach our coordination desk.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Contact Form: Resend Card */}
        <div className="lg:col-span-7">
          <div className="resend-card p-6 sm:p-8">
            {submitted ? (
              <div className="py-12 text-center space-y-4">
                <span className="inline-flex items-center justify-center w-12 h-12 rounded-[6px] border border-[#3ad389]/30 bg-[#0b0e14] text-[#3ad389]">
                  <CheckCircle2 className="w-6 h-6" />
                </span>
                <h3 className="text-xl font-medium text-[#ffffff]">Dispatch Transmitted</h3>
                <p className="text-xs text-[#a1a4a5] max-w-sm mx-auto">
                  Your ticket has been logged into the IAR Student Coordinator Queue. You will receive an email at <span className="text-[#ffffff]">{email}</span>.
                </p>
                <button
                  onClick={() => { setSubmitted(false); setMessage(''); }}
                  className="resend-btn-ghost text-xs mt-4"
                >
                  Send Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <h3 className="text-lg font-medium text-[#ffffff]">Log a Campus Inquiry</h3>
                  <p className="text-xs text-[#a1a4a5] mt-1">Average response time: &lt; 4 hours during active hackathons.</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="block text-xs font-mono text-[#a1a4a5]">YOUR FULL NAME</label>
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      required
                      placeholder="Aarav Patel"
                      className="w-full bg-[#000000] border border-[#292d30] focus:border-[#ffffff] text-[#ffffff] rounded-[6px] px-3 py-2 text-sm outline-none"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="block text-xs font-mono text-[#a1a4a5]">CAMPUS EMAIL</label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                      placeholder="student@iar.ac.in"
                      className="w-full bg-[#000000] border border-[#292d30] focus:border-[#ffffff] text-[#ffffff] rounded-[6px] px-3 py-2 text-sm outline-none font-mono"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="block text-xs font-mono text-[#a1a4a5]">INQUIRY TOPIC</label>
                  <select
                    value={topic}
                    onChange={(e) => setTopic(e.target.value as any)}
                    className="w-full bg-[#000000] border border-[#292d30] focus:border-[#ffffff] text-[#f0f0f0] rounded-[6px] px-3 py-2 text-sm outline-none"
                  >
                    <option value="student_support">Student Teammate & Join Code Support</option>
                    <option value="club_onboarding">Club Onboarding / Organizer Desk Request</option>
                    <option value="sponsor">Industry Sponsorship & Mentorship</option>
                    <option value="bug">Platform Feedback & Bug Report</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="block text-xs font-mono text-[#a1a4a5]">DETAILS / MESSAGE</label>
                  <textarea
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    required
                    rows={4}
                    placeholder="Provide details about your query or club requirements..."
                    className="w-full bg-[#000000] border border-[#292d30] focus:border-[#ffffff] text-[#ffffff] rounded-[6px] p-3 text-sm outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="resend-btn-white text-xs w-full sm:w-auto"
                >
                  <span>Submit Inquiry</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Campus Information */}
        <div className="lg:col-span-5 space-y-6">
          <div className="resend-card p-6 space-y-4">
            <h4 className="text-sm font-semibold uppercase tracking-wider text-[#ffffff] font-mono">
              Campus Headquarters
            </h4>
            <div className="space-y-3 text-xs text-[#a1a4a5]">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#9281f7] shrink-0 mt-0.5" />
                <span>
                  Institute of Advanced Research, Koba, Gandhinagar, Gujarat 382007, India
                </span>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-[#9281f7] shrink-0" />
                <span className="font-mono text-[#ffffff]">hackhub@iar.ac.in</span>
              </div>
              <div className="flex items-center gap-3">
                <Clock className="w-4 h-4 text-[#9281f7] shrink-0" />
                <span>Open Mon–Fri: 09:00 - 18:00 IST (24h during Live Sprints)</span>
              </div>
            </div>
          </div>

          <div className="resend-card p-6 space-y-2">
            <div className="font-mono text-[11px] text-[#3ad389]">LIVE SPRINT SUPPORT</div>
            <p className="text-xs text-[#a1a4a5] leading-relaxed">
              During active hackathons (e.g. InnoThon 2026), physical helpdesks operate in Central Lab Block 3 with on-duty ACM student mentors.
            </p>
          </div>
        </div>
      </div>

      {/* Frequently Asked Questions: Resend Accordion */}
      <div className="space-y-6 pt-6 border-t border-[#292d30]">
        <div className="space-y-2">
          <h2 className="text-2xl font-normal text-[#ffffff] tracking-[-0.03em]">
            Frequently Asked Questions
          </h2>
          <p className="text-xs text-[#a1a4a5]">
            Essential operational queries regarding team codes, eligibility constraints, and club publishing.
          </p>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div
                key={idx}
                className="rounded-[6px] border border-[#292d30] bg-[#000000] overflow-hidden transition-colors"
              >
                <button
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  className="w-full p-4 text-left flex items-center justify-between gap-4 text-sm font-medium text-[#ffffff] hover:text-[#9281f7] transition-colors"
                >
                  <span>{faq.q}</span>
                  <ChevronDown className={`w-4 h-4 text-[#6e727a] shrink-0 transition-transform ${isOpen ? 'rotate-180 text-[#ffffff]' : ''}`} />
                </button>
                {isOpen && (
                  <div className="px-4 pb-4 text-xs text-[#a1a4a5] leading-relaxed border-t border-[#292d30]/60 pt-3">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
