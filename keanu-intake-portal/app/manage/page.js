'use client';

import { useState, useEffect } from 'react';
import { supabase } from '../../lib/supabase';
import { Lock, CheckCircle, Archive, Mail, ExternalLink } from 'lucide-react';

export default function ManageApplications() {
  const [authenticated, setAuthenticated] = useState(false);
  const [passcode, setPasscode] = useState('');
  const [applications, setApplications] = useState([]);
  const [filterCategory, setFilterCategory] = useState('all');

  const handleLogin = (e) => {
    e.preventDefault();
    if (passcode === process.env.NEXT_PUBLIC_MANAGE_PASSCODE) {
      setAuthenticated(true);
    } else {
      alert('Incorrect management passcode');
    }
  };

  const fetchApplications = async () => {
    const { data } = await supabase
      .from('intake_applications')
      .select('*')
      .order('created_at', { ascending: false });
    if (data) setApplications(data);
  };

  useEffect(() => {
    if (!authenticated) return;
    fetchApplications();
  }, [authenticated]);

  const updateStatus = async (id, newStatus) => {
    await supabase
      .from('intake_applications')
      .update({ status: newStatus })
      .eq('id', id);
    fetchApplications();
  };

  if (!authenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4">
        <form onSubmit={handleLogin} className="w-full max-w-sm border border-zinc-800 bg-zinc-900/60 p-6 rounded-2xl space-y-4">
          <div className="flex items-center gap-2 text-zinc-200 font-semibold">
            <Lock className="w-5 h-5 text-emerald-400" />
            <span>Management Triage Access</span>
          </div>
          <input
            type="password"
            value={passcode}
            onChange={(e) => setPasscode(e.target.value)}
            placeholder="Enter Management Passcode"
            className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-3 py-2.5 text-white"
          />
          <button type="submit" className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-semibold py-2.5 rounded-lg">
            Unlock Inbox
          </button>
        </form>
      </div>
    );
  }

  const filtered =
    filterCategory === 'all'
      ? applications
      : applications.filter((app) => app.category === filterCategory);

  return (
    <div className="max-w-5xl mx-auto px-4 py-10 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-zinc-800 pb-4">
        <div>
          <h1 className="text-2xl font-bold text-white">Management Intake & Screening Desk</h1>
          <p className="text-zinc-400 text-sm">Review applications before sending the private live-call portal link.</p>
        </div>

        {/* Category Filter */}
        <select
          value={filterCategory}
          onChange={(e) => setFilterCategory(e.target.value)}
          className="bg-zinc-900 border border-zinc-700 rounded-xl px-3.5 py-2 text-sm text-white"
        >
          <option value="all">All Categories ({applications.length})</option>
          <option value="video_appointment">Video Call Appointments</option>
          <option value="voice_appointment">Voice Call Appointments</option>
          <option value="meet_and_greet">Meet & Greet Appointments</option>
          <option value="sponsorship">Sponsorship Requests</option>
          <option value="scam_report">Scam & Imposter Reports</option>
        </select>
      </div>

      <div className="space-y-4">
        {filtered.length === 0 && (
          <p className="text-zinc-500 text-center py-12">No applications found in this category.</p>
        )}

        {filtered.map((app) => (
          <div key={app.id} className="border border-zinc-800 bg-zinc-900/50 rounded-2xl p-5 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded bg-zinc-800 text-emerald-400 mr-2">
                  {app.category.replace('_', ' ')}
                </span>
                <span className="font-bold text-white">{app.full_name}</span>
                <span className="text-xs text-zinc-400 ml-2">({app.email})</span>
              </div>
              <span className="text-xs uppercase px-2.5 py-1 rounded bg-zinc-950 border border-zinc-800 text-zinc-300">
                Status: {app.status.replace(/_/g, ' ')}
              </span>
            </div>

            <div className="text-xs text-zinc-400 flex flex-wrap gap-4">
              {app.location_or_company && <span><strong>Location/Org:</strong> {app.location_or_company}</span>}
              {app.preferred_date && <span><strong>Requested Window:</strong> {app.preferred_date}</span>}
              {app.phone && <span><strong>Phone:</strong> {app.phone}</span>}
            </div>

            {app.evidence_link && (
              <div className="text-xs text-red-400 bg-red-500/10 border border-red-500/20 p-2.5 rounded-lg flex items-center gap-2">
                <ExternalLink className="w-4 h-4 shrink-0" />
                <span><strong>Reported Handle/Link:</strong> {app.evidence_link}</span>
              </div>
            )}

            <p className="text-sm text-zinc-300 bg-zinc-950 p-3.5 rounded-xl border border-zinc-800/80 whitespace-pre-wrap">
              {app.details}
            </p>

            {/* Quick Action Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href={`mailto:${app.email}?subject=Official%20Appointment%20Confirmation&body=Hello%20${encodeURIComponent(
                  app.full_name
                )},%0D%0A%0D%0AYour%20request%20has%20been%20approved.%20Please%20use%20our%20private%20direct%20portal%20link%20at%20your%20scheduled%20time:`}
                onClick={() => updateStatus(app.id, 'approved_for_portal')}
                className="flex items-center gap-1.5 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold px-3.5 py-2 rounded-lg transition"
              >
                <Mail className="w-3.5 h-3.5" /> Approve & Email Private Portal Link
              </a>

              <button
                onClick={() => updateStatus(app.id, 'reviewed')}
                className="flex items-center gap-1.5 bg-zinc-800 hover:bg-zinc-700 text-zinc-200 text-xs font-semibold px-3.5 py-2 rounded-lg transition"
              >
                <CheckCircle className="w-3.5 h-3.5" /> Mark Reviewed
              </button>

              <button
                onClick={() => updateStatus(app.id, 'archived')}
                className="flex items-center gap-1.5 bg-zinc-950 hover:bg-zinc-800 text-zinc-400 text-xs font-semibold px-3.5 py-2 rounded-lg border border-zinc-800 transition"
              >
                <Archive className="w-3.5 h-3.5" /> Archive
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}