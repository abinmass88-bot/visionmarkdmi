import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import MainLayout from '../components/layout/MainLayout';
import Card from '../components/common/Card';
import Button from '../components/common/Button';
import Badge from '../components/common/Badge';
import Modal from '../components/common/Modal';
import FormInput from '../components/common/FormInput';
import { SkeletonLine } from '../components/common/Skeleton';
import { useToast } from '../context/ToastContext';
import { useAuth } from '../context/AuthContext';
import { mockApiService } from '../services/api';
import {
  MapPin,
  Calendar,
  Clock,
  CheckCircle2,
  Gift,
  Share2,
  Bookmark,
  MessageSquare,
  ShieldCheck
} from 'lucide-react';

const EventDetailsPage = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const { toast } = useToast();
  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);

  // Apply Modal
  const [applyModalOpen, setApplyModalOpen] = useState(false);
  const [message, setMessage] = useState('');
  const [applying, setApplying] = useState(false);

  useEffect(() => {
    mockApiService.getEventById(id || 'evt-101')
      .then(res => {
        setEvent(res);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [id]);

  const handleApplySubmit = async (e) => {
    e.preventDefault();
    setApplying(true);
    await mockApiService.applyToEvent(event.id, user?.id || 'vol-1', message);
    setApplying(false);
    toast.success('Your application has been submitted successfully!');
    setApplyModalOpen(false);
  };

  if (loading) {
    return (
      <MainLayout>
        <div className="max-w-4xl mx-auto p-8 space-y-6">
          <SkeletonLine className="h-64 w-full" />
          <SkeletonLine className="h-8 w-1/2" />
        </div>
      </MainLayout>
    );
  }

  if (!event) {
    return (
      <MainLayout>
        <div className="text-center py-20">
          <h2 className="text-2xl font-bold">Event Not Found</h2>
          <Link to="/events" className="text-indigo-600 underline mt-2 block">Return to events</Link>
        </div>
      </MainLayout>
    );
  }

  return (
    <MainLayout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
        {/* Banner Header */}
        <div className="relative h-72 sm:h-96 rounded-3xl overflow-hidden shadow-xl">
          <img src={event.banner} alt={event.title} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/40 to-transparent flex flex-col justify-end p-6 sm:p-10 text-white">
            <div className="flex items-center space-x-3 mb-3">
              <Badge variant="primary">{event.category}</Badge>
              {event.urgency === 'Urgent' && <Badge variant="danger">Urgent Need</Badge>}
            </div>
            <h1 className="text-2xl sm:text-4xl font-black leading-tight">{event.title}</h1>
            <div className="mt-3 flex flex-wrap items-center gap-4 text-xs font-semibold text-slate-300">
              <span className="flex items-center gap-1"><MapPin className="w-4 h-4 text-indigo-400" /> {event.location}</span>
              <span className="flex items-center gap-1"><Calendar className="w-4 h-4 text-indigo-400" /> {event.date}</span>
              <span className="flex items-center gap-1"><Clock className="w-4 h-4 text-indigo-400" /> {event.time}</span>
            </div>
          </div>
        </div>

        {/* 2 Column Details Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Organizer Card */}
            <Card className="p-5 flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <img src={event.organizerAvatar} alt={event.organizerName} className="w-12 h-12 rounded-full object-cover" />
                <div>
                  <div className="flex items-center space-x-1">
                    <h3 className="font-bold text-slate-900 dark:text-white text-base">{event.organizerName}</h3>
                    <ShieldCheck className="w-4 h-4 text-indigo-500" />
                  </div>
                  <p className="text-xs text-slate-400">Verified Non-Profit Partner</p>
                </div>
              </div>
              <Button variant="outline" size="sm">Contact Organizer</Button>
            </Card>

            {/* Overview Description */}
            <div className="space-y-3">
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">Project Description</h2>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{event.description}</p>
            </div>

            {/* Key Responsibilities */}
            <div className="space-y-3">
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">Volunteer Responsibilities</h2>
              <ul className="space-y-2">
                {event.responsibilities.map((r, i) => (
                  <li key={i} className="flex items-start space-x-2 text-sm text-slate-600 dark:text-slate-300">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                    <span>{r}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Perks & Benefits Provided */}
            <div className="space-y-3">
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">Provided Perks & Benefits</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {event.perks.map((perk, i) => (
                  <div key={i} className="p-3.5 rounded-xl bg-indigo-50/60 dark:bg-indigo-950/40 border border-indigo-100 dark:border-indigo-900/50 flex items-center space-x-2.5 text-xs font-semibold text-indigo-900 dark:text-indigo-200">
                    <Gift className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                    <span>{perk}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar CTA Card */}
          <div className="space-y-6">
            <Card className="p-6 space-y-6 sticky top-24">
              <div className="space-y-2">
                <span className="text-xs font-semibold text-slate-400 uppercase">Availability Status</span>
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-black text-emerald-600">{event.spotsTotal - event.spotsTaken} Spots Left</span>
                  <span className="text-xs font-bold text-slate-400">{event.spotsTaken} / {event.spotsTotal} Filled</span>
                </div>
                <div className="w-full bg-slate-100 dark:bg-slate-800 rounded-full h-2">
                  <div className="bg-emerald-500 h-full rounded-full" style={{ width: `${(event.spotsTaken / event.spotsTotal) * 100}%` }} />
                </div>
              </div>

              <Button variant="primary" size="lg" className="w-full" onClick={() => setApplyModalOpen(true)}>
                Apply for this Event
              </Button>

              <div className="pt-4 border-t border-slate-100 dark:border-slate-800 space-y-3 text-xs text-slate-500">
                <div className="flex items-center justify-between">
                  <span>Required Skills:</span>
                  <span className="font-semibold text-slate-700 dark:text-slate-300">{event.requiredSkills.join(', ')}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span>Format:</span>
                  <span className="font-semibold text-slate-700 dark:text-slate-300">{event.isRemote ? 'Remote / Online' : 'On-Site'}</span>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>

      {/* Apply Modal */}
      <Modal
        isOpen={applyModalOpen}
        onClose={() => setApplyModalOpen(false)}
        title={`Apply to Volunteer: ${event.title}`}
      >
        <form onSubmit={handleApplySubmit} className="space-y-4">
          <FormInput
            label="Application Note / Bio Highlight"
            name="message"
            type="textarea"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Tell the organizer why you'd be a great fit for this event..."
            required
          />
          <div className="flex justify-end space-x-3 pt-4">
            <Button variant="outline" onClick={() => setApplyModalOpen(false)}>Cancel</Button>
            <Button type="submit" variant="primary" isLoading={applying}>Submit Application</Button>
          </div>
        </form>
      </Modal>
    </MainLayout>
  );
};

export default EventDetailsPage;
