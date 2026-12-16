'use client';

import { useState } from 'react';
import { supabase } from '../lib/supabase';
import {
  Video,
  Phone,
  Users,
  Briefcase,
  ShieldAlert,
  ShieldCheck,
  CheckCircle2,
  Send,
} from 'lucide-react';

const CATEGORIES = [
  {
    id: 'video_appointment',
    title: 'Video Call Appointment',
    desc: 'Apply for a scheduled one-on-one video call session.',
    icon: Video,
    accent: 'emerald',
  },
  {
    id: 'voice_appointment',
    title: 'Voice Call Appointment',
    desc: 'Request an audio-only scheduled call window.',
    icon: Phone,
    accent: 'blue',
  },
  {
    id: 'meet_and_greet',
    title: 'Meet & Greet Appointment',
    desc: 'Inquire about upcoming tour stop or event meet & greets.',
    icon: Users,
    accent: 'purple',
  },
  {
    id: 'sponsorship',
    title: 'Sponsorship Request',
    desc: 'Brand partnerships, tour sponsorships, and official business.',
    icon: Briefcase,
    accent: 'amber',
  },
  {
    id: 'scam_report',
    title: 'Scam & Imposter Report',
    desc: 'Report fake social media accounts, romance scams, or fraud.',
    icon: ShieldAlert,
    accent: 'red',
  },
];

export default function IntakePortal() {
  const [selectedCategory, setSelectedCategory] = useState('video_appointment');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [locationOrCompany, setLocationOrCompany] = useState('');
  const [preferredDate, setPreferredDate] = useState('');
  const [details, setDetails] = useState('');
  const [evidenceLink, setEvidenceLink] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [submittedRef, setSubmittedRef] = useState(null);

  const activeCategoryObj = CATEGORIES.find((c) => c.id === selectedCategory);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);

    const { data, error } = await supabase
      .from('intake_applications')
      .insert([
        {
          category: selectedCategory,
          full_name: fullName,
          email,
          phone,
          location_or_company: locationOrCompany,
          preferred_date: preferredDate,
          details,
          evidence_link: evidenceLink,
          status: 'pending',
        },
      ])
      .select()
      .single();

    setSubmitting(false);

    if (!error && data) {
      setSubmittedRef(data.id.slice(0, 8).toUpperCase());
    } else {
      alert('There was an issue submitting your request. Please try again.');
    }
  };

  const resetForm = () => {
    setSubmittedRef(null);
    setFullName('');
    setEmail('');
    setPhone('');
    setLocationOrCompany('');
    setPreferredDate('');
    setDetails('');
    setEvidenceLink('');
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      {/* Official Anti-Imposter Banner */}
      <div className="border border-zinc-800 bg-zinc-900/70 rounded-2xl p-6 md:p-8 mb-10">
        <div className="flex items-center gap-2.5 text-emerald-400 mb-3">
          <ShieldCheck className="w-6 h-6" />
          <span className="text-xs font-bold uppercase tracking-widest">Official Verification & Intake Desk</span>
        </div>
        <h1 className="text-3xl font-bold text-white mb-3">
          Official Appointments, Partnerships & Scam Reporting
        </h1>
        <p className="text-zinc-400 text-sm leading-relaxed max-w-3xl">
          Please note: Keanu Reeves does <strong className="text-zinc-200">not</strong> have personal accounts on Instagram, Facebook, X (Twitter), TikTok, WhatsApp, or Telegram, and will never message fans privately asking for money, gift cards, or personal information. All legitimate appointment requests, sponsorships, and imposter reports are processed strictly through this official intake form.
        </p>
      </div>

      {/* Category Selection Grid */}
      <div className="mb-8">
        <h2 className="text-sm font-semibold uppercase tracking-wider text-zinc-400 mb-4">
          Step 1: Select Request Category
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {CATEGORIES.map((cat) => {
            const Icon = cat.icon;
            const isSelected = selectedCategory === cat.id;
            const isScam = cat.id === 'scam_report';

            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => {
                  setSelectedCategory(cat.id);
                  if (submittedRef) resetForm();
                }}
                className={`text-left p-4 rounded-xl border transition flex flex-col justify-between ${
                  isSelected
                    ? isScam
                      ? 'border-red-500 bg-red-500/10 text-white'
                      : 'border-emerald-500 bg-emerald-500/10 text-white'
                    : 'border-zinc-800 bg-zinc-900/40 text-zinc-400 hover:border-zinc-700 hover:bg-zinc-900/70'
                }`}
              >
                <div className="flex items-center gap-2.5 mb-2">
                  <Icon
                    className={`w-5 h-5 ${
                      isSelected
                        ? isScam
                          ? 'text-red-400'
                          : 'text-emerald-400'
                        : 'text-zinc-400'
                    }`}
                  />
                  <span className="font-semibold text-sm text-zinc-100">{cat.title}</span>
                </div>
                <p className="text-xs text-zinc-400 leading-relaxed">{cat.desc}</p>
              </button>
            );
          })}
        </div>
      </div>

      {/* Confirmation Screen after Submission */}
      {submittedRef ? (
        <div className="border border-emerald-500/30 bg-zinc-900/60 rounded-2xl p-8 text-center space-y-4">
          <div className="w-14 h-14 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center mx-auto text-emerald-400">
            <CheckCircle2 className="w-8 h-8" />
          </div>
          <h3 className="text-2xl font-bold text-white">Application Received</h3>
          <p className="text-zinc-300 text-sm max-w-md mx-auto">
            Your submission under <strong className="text-white">{activeCategoryObj?.title}</strong> has been logged with management.
          </p>
          <div className="inline-block bg-zinc-950 border border-zinc-800 px-4 py-2 rounded-lg text-xs text-zinc-400">
            Reference ID: <span className="text-emerald-400 font-mono font-bold">#{submittedRef}</span>
          </div>
          <p className="text-xs text-zinc-500 max-w-md mx-auto pt-2">
            If your appointment is approved, you will receive a private access link and scheduled time window via email.
          </p>
          <div className="pt-4">
            <button
              onClick={resetForm}
              className="text-sm bg-zinc-800 hover:bg-zinc-700 text-white px-5 py-2.5 rounded-xl transition"
            >
              Submit Another Request
            </button>
          </div>
        </div>
      ) : (
        /* Dynamic Application Form */
        <form
          onSubmit={handleSubmit}
          className="border border-zinc-800 bg-zinc-900/40 rounded-2xl p-6 md:p-8 space-y-6"
        >
          <div className="border-b border-zinc-800 pb-4">
            <h2 className="text-xl font-bold text-white">{activeCategoryObj?.title}</h2>
            <p className="text-sm text-zinc-400 mt-1">{activeCategoryObj?.desc}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-400 mb-1.5">
                Full Name *
              </label>
              <input
                required
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Your full legal name"
                className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-emerald-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-400 mb-1.5">
                Email Address *
              </label>
              <input
                required
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-emerald-500"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-400 mb-1.5">
                Phone Number (Optional)
              </label>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+1 (555) 000-0000"
                className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-emerald-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-400 mb-1.5">
                {selectedCategory === 'sponsorship'
                  ? 'Company / Brand Name *'
                  : selectedCategory === 'scam_report'
                  ? 'Platform Where Scam Occurred *'
                  : 'City & Country *'}
              </label>
              <input
                required
                type="text"
                value={locationOrCompany}
                onChange={(e) => setLocationOrCompany(e.target.value)}
                placeholder={
                  selectedCategory === 'sponsorship'
                    ? 'Acme Entertainment Inc.'
                    : selectedCategory === 'scam_report'
                    ? 'e.g., Instagram, WhatsApp, Telegram, Facebook'
                    : 'e.g., Los Angeles, USA'
                }
                className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-emerald-500"
              />
            </div>
          </div>

          {/* Conditional Field: Date/Tour Stop OR Imposter Handle */}
          {selectedCategory !== 'scam_report' ? (
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-400 mb-1.5">
                {selectedCategory === 'meet_and_greet'
                  ? 'Tour City / Event Date *'
                  : selectedCategory === 'sponsorship'
                  ? 'Campaign Timeline / Target Date *'
                  : 'Preferred Date & Time Window (with Timezone) *'}
              </label>
              <input
                required
                type="text"
                value={preferredDate}
                onChange={(e) => setPreferredDate(e.target.value)}
                placeholder={
                  selectedCategory === 'meet_and_greet'
                    ? 'e.g., Dogstar Show - Austin, TX'
                    : 'e.g., Weekends after 4:00 PM PST'
                }
                className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-emerald-500"
              />
            </div>
          ) : (
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-400 mb-1.5">
                Imposter Username / Profile Link / Phone Number *
              </label>
              <input
                required
                type="text"
                value={evidenceLink}
                onChange={(e) => setEvidenceLink(e.target.value)}
                placeholder="Paste the fake profile URL, @handle, or phone number used by the scammer"
                className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-red-500"
              />
            </div>
          )}

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-400 mb-1.5">
              {selectedCategory === 'scam_report'
                ? 'Incident Description & Details *'
                : selectedCategory === 'sponsorship'
                ? 'Sponsorship Proposal & Budget Overview *'
                : 'Reason for Request / Message *'}
            </label>
            <textarea
              required
              rows={4}
              value={details}
              onChange={(e) => setDetails(e.target.value)}
              placeholder={
                selectedCategory === 'scam_report'
                  ? 'Describe how the imposter contacted you, what they claimed, and whether any funds or personal details were requested...'
                  : 'Provide full details for the management team to review...'
              }
              className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-emerald-500"
            />
          </div>

          <button
            disabled={submitting}
            type="submit"
            className={`w-full flex items-center justify-center gap-2 font-semibold py-3.5 rounded-xl transition text-white ${
              selectedCategory === 'scam_report'
                ? 'bg-red-600 hover:bg-red-500'
                : 'bg-emerald-600 hover:bg-emerald-500'
            }`}
          >
            <Send className="w-4 h-4" />
            {submitting ? 'Submitting...' : `Submit ${activeCategoryObj?.title}`}
          </button>
        </form>
      )}
    </div>
  );
}