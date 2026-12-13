import React, { useState } from 'react';
import { X, Calendar, Clock, Video, FileText, UserCheck, AlertCircle } from 'lucide-react';
import type { Application, ScheduleInterviewPayload } from '../types';

interface ScheduleInterviewModalProps {
  application: Application | null;
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (payload: ScheduleInterviewPayload) => Promise<void>;
}

const ROUND_PRESETS = [
  'Online Coding Assessment',
  'Technical Round 1 (Data Structures)',
  'Technical Round 2 (System Architecture)',
  'Managerial & Fitment Discussion',
  'HR & Culture Round',
];

export const ScheduleInterviewModal: React.FC<ScheduleInterviewModalProps> = ({
  application,
  isOpen,
  onClose,
  onSubmit,
}) => {
  const [roundName, setRoundName] = useState(ROUND_PRESETS[0]);
  const [customRound, setCustomRound] = useState('');
  const [scheduledTime, setScheduledTime] = useState('');
  const [venueOrLink, setVenueOrLink] = useState('https://meet.google.com/pfs-interview');
  const [feedback, setFeedback] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!isOpen || !application) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const finalRound = customRound.trim() ? customRound.trim() : roundName;

    if (!scheduledTime || !venueOrLink.trim()) {
      setError('Please provide the scheduled time and meeting venue/link.');
      return;
    }

    setLoading(true);
    setError(null);
    try {
      // Ensure ISO string formatting for Django DateTimeField
      const dateObj = new Date(scheduledTime);
      await onSubmit({
        application: application.id,
        round_name: finalRound,
        scheduled_time: dateObj.toISOString(),
        venue_or_link: venueOrLink.trim(),
        feedback: feedback.trim(),
      });
      onClose();
    } catch (err: any) {
      setError(err?.response?.data?.message || 'Failed to schedule interview round.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm animate-fadeIn">
      <div className="relative w-full max-w-lg bg-slate-900 border border-slate-700/80 rounded-2xl shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800 bg-slate-800/40">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-purple-600/20 text-purple-400 rounded-lg border border-purple-500/30">
              <Calendar className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-white">Schedule Interview Slot</h2>
              <p className="text-xs text-slate-400">Coordinate evaluation round and virtual meeting</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Candidate Context Pill */}
        <div className="mx-6 mt-4 p-3 bg-slate-800/80 rounded-xl border border-slate-700/70 flex items-center justify-between text-xs">
          <div>
            <span className="text-slate-400 block">Candidate</span>
            <span className="font-semibold text-white">
              {application.student_details?.full_name} ({application.student_details?.roll_number})
            </span>
          </div>
          <div className="text-right">
            <span className="text-slate-400 block">Drive</span>
            <span className="font-semibold text-indigo-400">
              {application.drive_details?.company_name} — {application.drive_details?.job_role}
            </span>
          </div>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {error && (
            <div className="p-3 bg-rose-500/10 border border-rose-500/30 rounded-xl text-rose-400 text-xs flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1.5">
              Round Name *
            </label>
            <select
              value={roundName}
              onChange={(e) => {
                setRoundName(e.target.value);
                setCustomRound('');
              }}
              className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-xl text-xs text-white focus:outline-none focus:border-purple-500"
            >
              {ROUND_PRESETS.map((r) => (
                <option key={r} value={r}>
                  {r}
                </option>
              ))}
              <option value="Custom">-- Custom Round Name --</option>
            </select>

            {roundName === 'Custom' && (
              <input
                type="text"
                placeholder="Enter custom round title..."
                value={customRound}
                onChange={(e) => setCustomRound(e.target.value)}
                className="w-full mt-2 px-3 py-2 bg-slate-800 border border-slate-700 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-purple-500"
              />
            )}
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1.5">
              Scheduled Date & Time *
            </label>
            <div className="relative">
              <Clock className="absolute left-3 top-2.5 w-4 h-4 text-slate-500" />
              <input
                type="datetime-local"
                required
                value={scheduledTime}
                onChange={(e) => setScheduledTime(e.target.value)}
                className="w-full pl-9 pr-3 py-2 bg-slate-800 border border-slate-700 rounded-xl text-xs text-white focus:outline-none focus:border-purple-500"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1.5">
              Venue or Meeting URL *
            </label>
            <div className="relative">
              <Video className="absolute left-3 top-2.5 w-4 h-4 text-slate-500" />
              <input
                type="text"
                required
                placeholder="https://meet.google.com/xxx or Placement Lab 2"
                value={venueOrLink}
                onChange={(e) => setVenueOrLink(e.target.value)}
                className="w-full pl-9 pr-3 py-2 bg-slate-800 border border-slate-700 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-purple-500"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1.5">
              Instructions or Evaluator Notes (Optional)
            </label>
            <div className="relative">
              <FileText className="absolute left-3 top-2.5 w-4 h-4 text-slate-500" />
              <textarea
                rows={2}
                placeholder="e.g. Candidate scored 95% in coding round. Focus on concurrency."
                value={feedback}
                onChange={(e) => setFeedback(e.target.value)}
                className="w-full pl-9 pr-3 py-2 bg-slate-800 border border-slate-700 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-purple-500"
              />
            </div>
          </div>

          {/* Footer Actions */}
          <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-800">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl text-xs font-medium transition"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="px-5 py-2 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white rounded-xl text-xs font-semibold shadow-lg shadow-purple-600/30 transition disabled:opacity-50 flex items-center gap-1.5"
            >
              <UserCheck className="w-3.5 h-3.5" />
              {loading ? 'Confirming...' : 'Confirm Schedule'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
