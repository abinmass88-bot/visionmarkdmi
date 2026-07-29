import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import MainLayout from '../components/layout/MainLayout';
import Card from '../components/common/Card';
import Button from '../components/common/Button';
import Badge from '../components/common/Badge';
import FormInput from '../components/common/FormInput';
import { SkeletonCard } from '../components/common/Skeleton';
import Modal from '../components/common/Modal';
import { useToast } from '../context/ToastContext';
import { useAuth } from '../context/AuthContext';
import { mockApiService } from '../services/api';
import {
  Search,
  Filter,
  MapPin,
  Calendar as CalendarIcon,
  Clock,
  LayoutGrid,
  List,
  Sparkles,
  ArrowRight
} from 'lucide-react';

const EventListingPage = () => {
  const { user } = useAuth();
  const { toast } = useToast();
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  // Filters
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [isRemoteOnly, setIsRemoteOnly] = useState(false);
  const [viewMode, setViewMode] = useState('grid'); // 'grid' or 'list'

  // Apply Modal
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [applyMessage, setApplyMessage] = useState('');
  const [applying, setApplying] = useState(false);

  useEffect(() => {
    setLoading(true);
    mockApiService.getEvents({ search, category, isRemote: isRemoteOnly ? true : undefined })
      .then(res => {
        setEvents(res);
        setLoading(false);
      });
  }, [search, category, isRemoteOnly]);

  const handleQuickApply = async (e) => {
    e.preventDefault();
    if (!selectedEvent) return;
    setApplying(true);
    await mockApiService.applyToEvent(selectedEvent.id, user?.id || 'vol-1', applyMessage);
    setApplying(false);
    toast.success(`Application submitted for ${selectedEvent.title}!`);
    setSelectedEvent(null);
    setApplyMessage('');
  };

  const categories = ['All', 'Environment', 'Education', 'Disaster Relief', 'Healthcare'];

  return (
    <MainLayout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
        {/* Page Header */}
        <div className="space-y-2 text-center sm:text-left">
          <h1 className="text-3xl font-black text-slate-900 dark:text-white">
            Explore Volunteering Opportunities
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Find and apply to local and remote community projects matching your passion.
          </p>
        </div>

        {/* Filter Toolbar */}
        <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col md:flex-row items-center justify-between gap-4">
          {/* Search Input */}
          <div className="relative w-full md:w-80">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search title, cause, location..."
              className="w-full pl-10 pr-4 py-2 text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 text-slate-900 dark:text-slate-100 placeholder-slate-400"
            />
          </div>

          {/* Category Chips */}
          <div className="flex items-center space-x-1.5 overflow-x-auto max-w-full pb-1 md:pb-0">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setCategory(cat)}
                className={`px-3.5 py-1.5 text-xs font-semibold rounded-xl whitespace-nowrap transition-all ${
                  category === cat
                    ? 'bg-indigo-600 text-white shadow-sm'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Controls: Remote & Grid/List toggle */}
          <div className="flex items-center space-x-3 w-full md:w-auto justify-between md:justify-end">
            <label className="flex items-center space-x-2 text-xs font-semibold cursor-pointer text-slate-600 dark:text-slate-300">
              <input
                type="checkbox"
                checked={isRemoteOnly}
                onChange={(e) => setIsRemoteOnly(e.target.checked)}
                className="rounded text-indigo-600 focus:ring-indigo-500"
              />
              <span>Remote Only</span>
            </label>

            <div className="flex items-center p-1 bg-slate-100 dark:bg-slate-800 rounded-xl">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-1.5 rounded-lg transition-colors ${viewMode === 'grid' ? 'bg-white dark:bg-slate-900 shadow-sm text-indigo-600 dark:text-indigo-400' : 'text-slate-400'}`}
              >
                <LayoutGrid className="w-4 h-4" />
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`p-1.5 rounded-lg transition-colors ${viewMode === 'list' ? 'bg-white dark:bg-slate-900 shadow-sm text-indigo-600 dark:text-indigo-400' : 'text-slate-400'}`}
              >
                <List className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Events Feed */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <SkeletonCard />
            <SkeletonCard />
            <SkeletonCard />
          </div>
        ) : events.length > 0 ? (
          <div className={viewMode === 'grid' ? 'grid grid-cols-1 md:grid-cols-3 gap-6' : 'space-y-4'}>
            {events.map((evt) => (
              <Card
                key={evt.id}
                hoverEffect
                className={`overflow-hidden ${viewMode === 'list' ? 'flex flex-col sm:flex-row items-center' : 'flex flex-col'}`}
              >
                <div className={`relative ${viewMode === 'list' ? 'w-full sm:w-64 h-44 shrink-0' : 'h-48'}`}>
                  <img src={evt.banner} alt={evt.title} className="w-full h-full object-cover" />
                  <div className="absolute top-3 left-3">
                    <Badge variant="primary">{evt.category}</Badge>
                  </div>
                  {evt.urgency === 'Urgent' && (
                    <div className="absolute top-3 right-3">
                      <Badge variant="danger">Urgent</Badge>
                    </div>
                  )}
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between w-full">
                  <div>
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white line-clamp-1">{evt.title}</h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-indigo-500" /> {evt.location}
                    </p>
                    <p className="text-xs text-slate-400 mt-0.5 flex items-center gap-1">
                      <CalendarIcon className="w-3.5 h-3.5" /> {evt.date} • {evt.time}
                    </p>
                    <p className="text-sm text-slate-600 dark:text-slate-300 mt-3 line-clamp-2">{evt.description}</p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                    <span className="text-xs font-semibold text-emerald-600">
                      {evt.spotsTotal - evt.spotsTaken} spots remaining
                    </span>
                    <div className="flex items-center space-x-2">
                      <Button variant="outline" size="sm" onClick={() => setSelectedEvent(evt)}>Quick Apply</Button>
                      <Link to={`/events/${evt.id}`}>
                        <Button variant="primary" size="sm" icon={ArrowRight}>Details</Button>
                      </Link>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        ) : (
          <div className="text-center py-16 text-slate-400 space-y-2">
            <p className="text-lg font-bold">No events matched your search filters.</p>
            <p className="text-xs">Try clearing your search term or selecting "All" categories.</p>
          </div>
        )}
      </div>

      {/* Quick Apply Modal */}
      {selectedEvent && (
        <Modal
          isOpen={!!selectedEvent}
          onClose={() => setSelectedEvent(null)}
          title={`Apply for ${selectedEvent.title}`}
          subtitle={`Organized by ${selectedEvent.organizerName}`}
        >
          <form onSubmit={handleQuickApply} className="space-y-4">
            <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800 text-xs space-y-1">
              <p><span className="font-bold text-slate-900 dark:text-white">Date & Time:</span> {selectedEvent.date} ({selectedEvent.time})</p>
              <p><span className="font-bold text-slate-900 dark:text-white">Location:</span> {selectedEvent.location}</p>
            </div>

            <FormInput
              label="Why are you interested in joining?"
              name="applyMessage"
              type="textarea"
              value={applyMessage}
              onChange={(e) => setApplyMessage(e.target.value)}
              placeholder="Share relevant skills, background, or motivation..."
              rows={3}
            />

            <div className="flex justify-end space-x-3 pt-4">
              <Button variant="outline" onClick={() => setSelectedEvent(null)}>Cancel</Button>
              <Button type="submit" variant="primary" isLoading={applying}>Confirm Application</Button>
            </div>
          </form>
        </Modal>
      )}
    </MainLayout>
  );
};

export default EventListingPage;
