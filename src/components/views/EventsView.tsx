import React, { useState, useEffect } from 'react';
import { 
  Calendar, MapPin, Users, DollarSign, Plus, Sparkles, 
  Clock, CheckCircle2, Flame, Image 
} from 'lucide-react';
import { useI18n } from '../../context/I18nContext';
import { mockEvents } from '../../data/mockData';
import { MallEvent } from '../../types';
import { Modal } from '../common/Modal';
import { SupabaseDataService } from '../../services/supabaseService';

export const EventsView: React.FC = () => {
  const { t } = useI18n();
  const [events, setEvents] = useState<MallEvent[]>(mockEvents);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  // Form State
  const [title, setTitle] = useState('');
  const [type, setType] = useState<MallEvent['type']>('Brand Expo');
  const [location, setLocation] = useState('Central Atrium Stage');
  const [organizer, setOrganizer] = useState('');
  const [expectedFootfall, setExpectedFootfall] = useState<number>(15000);
  const [budgetUSD, setBudgetUSD] = useState<number>(8500);
  const [startDate, setStartDate] = useState('2026-08-15');
  const [endDate, setEndDate] = useState('2026-08-18');
  const [description, setDescription] = useState('');

  useEffect(() => {
    SupabaseDataService.getEvents().then(res => setEvents(res));
  }, []);

  const handleCreateEvent = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const newEvt = await SupabaseDataService.addEvent({
      title,
      type,
      location,
      organizer,
      expectedFootfall,
      budgetUSD,
      startDate,
      endDate,
      description,
      status: 'Upcoming',
      bannerImage: 'https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&q=80&w=800'
    });

    setEvents(prev => [newEvt, ...prev]);
    setIsAddModalOpen(false);
    setLoading(false);

    // Reset Form
    setTitle('');
    setOrganizer('');
    setDescription('');
  };

  return (
    <div className="space-y-6 text-left">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 dark:text-slate-100">
            {t('nav.events')}
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Schedule central atrium promotions, brand launch expos, and food festival stage bookings.
          </p>
        </div>

        <button 
          onClick={() => setIsAddModalOpen(true)}
          className="px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs shadow-lg shadow-blue-500/20 flex items-center gap-2 self-start sm:self-auto transition-all"
        >
          <Plus className="w-4 h-4" />
          <span>Book Event Space</span>
        </button>
      </div>

      {/* EVENT CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {events.map((evt) => (
          <div
            key={evt.id}
            className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-xl transition-all overflow-hidden flex flex-col justify-between"
          >
            <div>
              {/* Event Image Banner */}
              <div className="relative h-44 overflow-hidden bg-slate-800">
                <img
                  src={evt.bannerImage}
                  alt={evt.title}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />

                <span className={`absolute top-3 right-3 px-2.5 py-1 rounded-full text-[10px] font-bold border ${
                  evt.status === 'Live Now'
                    ? 'bg-amber-500/20 text-amber-400 border-amber-500/50 animate-pulse'
                    : 'bg-blue-500/20 text-blue-400 border-blue-500/50'
                }`}>
                  {evt.status}
                </span>

                <div className="absolute bottom-3 left-3 text-white">
                  <span className="text-[10px] font-mono uppercase bg-slate-900/80 px-2 py-0.5 rounded border border-slate-700">
                    {evt.type}
                  </span>
                </div>
              </div>

              {/* Event Details */}
              <div className="p-5 space-y-3">
                <h3 className="font-bold text-base text-slate-900 dark:text-slate-100">{evt.title}</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed line-clamp-2">
                  {evt.description}
                </p>

                <div className="grid grid-cols-2 gap-2 text-xs p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800">
                  <div>
                    <span className="text-[10px] text-slate-400 block">Atrium Space:</span>
                    <span className="font-semibold text-slate-800 dark:text-slate-200 truncate block">{evt.location}</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-400 block">Expected Footfall:</span>
                    <span className="font-bold text-teal-500">{evt.expectedFootfall.toLocaleString()}</span>
                  </div>
                </div>

                <div className="text-xs text-slate-500 space-y-1">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-3.5 h-3.5 text-blue-500" />
                    <span>{evt.startDate} to {evt.endDate}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Users className="w-3.5 h-3.5 text-blue-500" />
                    <span>Organizer: {evt.organizer}</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-4 border-t border-slate-100 dark:border-slate-800/80 bg-slate-50/50 dark:bg-slate-900/50 flex justify-between items-center">
              <span className="text-xs font-extrabold text-blue-600 dark:text-blue-400">
                Budget: ${evt.budgetUSD.toLocaleString()}
              </span>
              <button 
                onClick={() => alert(`Footfall telemetry active for ${evt.title}`)}
                className="px-3 py-1.5 rounded-lg bg-blue-600 text-white font-semibold text-xs"
              >
                Track Live
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* BOOK EVENT SPACE MODAL */}
      <Modal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        title="Book Atrium Event Space"
        subtitle="Schedule marketing promotions & brand expos"
      >
        <form onSubmit={handleCreateEvent} className="space-y-4 text-left">
          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
              Event Title
            </label>
            <input
              type="text"
              required
              placeholder="e.g. Kigali Tech & Innovation Expo 2026"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full px-3 py-2 text-xs rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500/50"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Event Category Type
              </label>
              <select
                value={type}
                onChange={(e) => setType(e.target.value as any)}
                className="w-full px-3 py-2 text-xs rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 focus:outline-none"
              >
                <option value="Brand Expo">Brand Expo</option>
                <option value="Food & Music Fest">Food & Music Fest</option>
                <option value="Product Launch">Product Launch</option>
                <option value="Seasonal Sale">Seasonal Sale</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Atrium Venue Space
              </label>
              <select
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="w-full px-3 py-2 text-xs rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 focus:outline-none"
              >
                <option value="Central Atrium Stage">Central Atrium Stage</option>
                <option value="North Wing Promo Plaza">North Wing Promo Plaza</option>
                <option value="South Court Amphitheatre">South Court Amphitheatre</option>
                <option value="Rooftop Skydeck">Rooftop Skydeck</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
              Organizer Company / Sponsor
            </label>
            <input
              type="text"
              required
              placeholder="e.g. MTN Rwanda & Samsung"
              value={organizer}
              onChange={(e) => setOrganizer(e.target.value)}
              className="w-full px-3 py-2 text-xs rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Expected Footfall Visitors
              </label>
              <input
                type="number"
                required
                value={expectedFootfall}
                onChange={(e) => setExpectedFootfall(Number(e.target.value))}
                className="w-full px-3 py-2 text-xs rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Budget Allocation ($ USD)
              </label>
              <input
                type="number"
                required
                value={budgetUSD}
                onChange={(e) => setBudgetUSD(Number(e.target.value))}
                className="w-full px-3 py-2 text-xs rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Start Date
              </label>
              <input
                type="date"
                required
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                className="w-full px-3 py-2 text-xs rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                End Date
              </label>
              <input
                type="date"
                required
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
                className="w-full px-3 py-2 text-xs rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
              Event Description & Highlights
            </label>
            <textarea
              rows={2}
              required
              placeholder="Highlight brand activations, stage setups, security requirements..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full px-3 py-2 text-xs rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 focus:outline-none"
            />
          </div>

          <div className="flex justify-end gap-3 pt-3 border-t border-slate-200 dark:border-slate-800">
            <button
              type="button"
              onClick={() => setIsAddModalOpen(false)}
              className="px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-bold"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold shadow-md shadow-blue-500/20"
            >
              {loading ? 'Scheduling...' : 'Schedule Event'}
            </button>
          </div>
        </form>
      </Modal>

    </div>
  );
};
