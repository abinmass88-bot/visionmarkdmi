import React, { useState, useEffect } from 'react';
import DashboardLayout from '../components/layout/DashboardLayout';
import Card from '../components/common/Card';
import Button from '../components/common/Button';
import Badge from '../components/common/Badge';
import DataTable from '../components/common/DataTable';
import Modal from '../components/common/Modal';
import FormInput from '../components/common/FormInput';
import { useToast } from '../context/ToastContext';
import { mockApiService } from '../services/api';
import {
  Building2,
  Users,
  Calendar,
  Plus,
  CheckCircle2,
  XCircle,
  Eye,
  FileSpreadsheet
} from 'lucide-react';

const OrganizerDashboard = () => {
  const { toast } = useToast();
  const [applications, setApplications] = useState([]);
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  // Modal State for New Event Creation
  const [createModalOpen, setCreateModalOpen] = useState(false);
  const [newEvent, setNewEvent] = useState({
    title: '',
    category: 'Environment',
    location: '',
    date: '',
    time: '09:00 AM - 02:00 PM',
    spotsTotal: 30,
    description: '',
    requiredSkills: 'Teamwork, Stamina'
  });

  // Modal State for Applicant Inspection
  const [selectedApplicant, setSelectedApplicant] = useState(null);

  useEffect(() => {
    Promise.all([
      mockApiService.getApplications('organizer'),
      mockApiService.getEvents()
    ]).then(([appsRes, evtsRes]) => {
      setApplications(appsRes);
      setEvents(evtsRes);
      setLoading(false);
    });
  }, []);

  const handleStatusChange = async (appId, newStatus) => {
    await mockApiService.updateApplicationStatus(appId, newStatus);
    setApplications(prev =>
      prev.map(a => (a.id === appId ? { ...a, status: newStatus } : a))
    );
    toast.success(`Application marked as ${newStatus}`);
  };

  const handleCreateEvent = async (e) => {
    e.preventDefault();
    if (!newEvent.title || !newEvent.location || !newEvent.date) {
      toast.error('Please fill in all required event fields.');
      return;
    }
    const created = await mockApiService.createEvent({
      ...newEvent,
      organizerId: 'org-1',
      organizerName: 'GreenEarth Alliance',
      banner: 'https://images.unsplash.com/photo-1618477461853-cf6ed80faba5?auto=format&fit=crop&q=80&w=800'
    });
    setEvents(prev => [created, ...prev]);
    toast.success('Event published successfully!');
    setCreateModalOpen(false);
  };

  // DataTable Columns Configuration
  const appColumns = [
    {
      header: 'Volunteer',
      accessor: 'volunteerName',
      render: (row) => (
        <div className="flex items-center space-x-3">
          <img src={row.volunteerAvatar} alt={row.volunteerName} className="w-8 h-8 rounded-full object-cover" />
          <div>
            <p className="font-bold text-slate-900 dark:text-white">{row.volunteerName}</p>
            <p className="text-xs text-slate-400">{row.volunteerEmail}</p>
          </div>
        </div>
      )
    },
    { header: 'Event Title', accessor: 'eventTitle' },
    { header: 'Applied Date', accessor: 'appliedDate', sortable: true },
    {
      header: 'Status',
      accessor: 'status',
      render: (row) => (
        <Badge variant={row.status === 'Approved' ? 'success' : row.status === 'Rejected' ? 'danger' : 'warning'}>
          {row.status}
        </Badge>
      )
    },
    {
      header: 'Actions',
      render: (row) => (
        <div className="flex items-center space-x-2">
          <button
            onClick={() => setSelectedApplicant(row)}
            className="p-1.5 rounded-lg text-slate-500 hover:text-indigo-600 hover:bg-slate-100 dark:hover:bg-slate-800"
            title="View Details"
          >
            <Eye className="w-4 h-4" />
          </button>
          <button
            onClick={() => handleStatusChange(row.id, 'Approved')}
            className="p-1.5 rounded-lg text-emerald-600 hover:bg-emerald-50 dark:hover:bg-emerald-950/40"
            title="Approve"
          >
            <CheckCircle2 className="w-4 h-4" />
          </button>
          <button
            onClick={() => handleStatusChange(row.id, 'Rejected')}
            className="p-1.5 rounded-lg text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40"
            title="Reject"
          >
            <XCircle className="w-4 h-4" />
          </button>
        </div>
      )
    }
  ];

  return (
    <DashboardLayout>
      <div className="space-y-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
              Organizer Portal Overview 🏢
            </h1>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
              Manage your hosted events, review incoming volunteer applications, and track attendance.
            </p>
          </div>
          <Button variant="primary" icon={Plus} onClick={() => setCreateModalOpen(true)}>
            Create New Event
          </Button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card className="p-6">
            <p className="text-xs font-semibold text-slate-400 uppercase">Hosted Events</p>
            <p className="text-3xl font-black text-slate-900 dark:text-white mt-1">{events.length}</p>
          </Card>
          <Card className="p-6">
            <p className="text-xs font-semibold text-slate-400 uppercase">Applications Queue</p>
            <p className="text-3xl font-black text-indigo-600 dark:text-indigo-400 mt-1">{applications.length}</p>
          </Card>
          <Card className="p-6">
            <p className="text-xs font-semibold text-slate-400 uppercase">Volunteers Engaged</p>
            <p className="text-3xl font-black text-emerald-600 dark:text-emerald-400 mt-1">1,280</p>
          </Card>
          <Card className="p-6">
            <p className="text-xs font-semibold text-slate-400 uppercase">Attendance Rate</p>
            <p className="text-3xl font-black text-purple-600 dark:text-purple-400 mt-1">94.8%</p>
          </Card>
        </div>

        {/* Applications Review Table */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">Volunteer Applications Queue</h2>
            <span className="text-xs font-semibold text-slate-500">{applications.length} Pending Actions</span>
          </div>

          <DataTable columns={appColumns} data={applications} pageSize={4} />
        </div>
      </div>

      {/* Modal for Creating New Event */}
      <Modal
        isOpen={createModalOpen}
        onClose={() => setCreateModalOpen(false)}
        title="Host a New Volunteering Event"
        subtitle="Fill in the details below to publish an opportunity to thousands of volunteers."
      >
        <form onSubmit={handleCreateEvent} className="space-y-4">
          <FormInput
            label="Event Title"
            name="title"
            value={newEvent.title}
            onChange={(e) => setNewEvent(prev => ({ ...prev, title: e.target.value }))}
            placeholder="e.g. Urban Tree Planting Initiative"
            required
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <FormInput
              label="Category"
              name="category"
              type="select"
              value={newEvent.category}
              onChange={(e) => setNewEvent(prev => ({ ...prev, category: e.target.value }))}
              options={[
                { value: 'Environment', label: 'Environment' },
                { value: 'Education', label: 'Education' },
                { value: 'Disaster Relief', label: 'Disaster Relief' },
                { value: 'Healthcare', label: 'Healthcare' }
              ]}
            />

            <FormInput
              label="Event Date"
              name="date"
              type="date"
              value={newEvent.date}
              onChange={(e) => setNewEvent(prev => ({ ...prev, date: e.target.value }))}
              required
            />
          </div>

          <FormInput
            label="Location"
            name="location"
            value={newEvent.location}
            onChange={(e) => setNewEvent(prev => ({ ...prev, location: e.target.value }))}
            placeholder="e.g. Golden Gate Park, SF"
            required
          />

          <FormInput
            label="Detailed Description"
            name="description"
            type="textarea"
            value={newEvent.description}
            onChange={(e) => setNewEvent(prev => ({ ...prev, description: e.target.value }))}
            placeholder="Describe duties, expectations, and meeting spot..."
          />

          <div className="flex justify-end space-x-3 pt-4 border-t border-slate-100 dark:border-slate-800">
            <Button variant="outline" onClick={() => setCreateModalOpen(false)}>Cancel</Button>
            <Button type="submit" variant="primary">Publish Event</Button>
          </div>
        </form>
      </Modal>

      {/* Modal for Applicant Details */}
      {selectedApplicant && (
        <Modal
          isOpen={!!selectedApplicant}
          onClose={() => setSelectedApplicant(null)}
          title={`Applicant: ${selectedApplicant.volunteerName}`}
        >
          <div className="space-y-4 text-sm text-slate-600 dark:text-slate-300">
            <div className="flex items-center space-x-4 p-4 rounded-2xl bg-slate-50 dark:bg-slate-800">
              <img src={selectedApplicant.volunteerAvatar} className="w-12 h-12 rounded-full object-cover" />
              <div>
                <h4 className="font-bold text-slate-900 dark:text-white">{selectedApplicant.volunteerName}</h4>
                <p className="text-xs text-slate-400">{selectedApplicant.volunteerEmail}</p>
              </div>
            </div>
            <div>
              <p className="font-bold text-slate-900 dark:text-white">Volunteer Statement / Message:</p>
              <p className="p-3 mt-1 rounded-xl bg-slate-100 dark:bg-slate-800/60 italic text-slate-700 dark:text-slate-300">
                "{selectedApplicant.message || 'No additional message provided.'}"
              </p>
            </div>
            <div className="flex justify-end space-x-3 pt-4">
              <Button variant="danger" onClick={() => { handleStatusChange(selectedApplicant.id, 'Rejected'); setSelectedApplicant(null); }}>
                Reject Application
              </Button>
              <Button variant="success" onClick={() => { handleStatusChange(selectedApplicant.id, 'Approved'); setSelectedApplicant(null); }}>
                Approve Application
              </Button>
            </div>
          </div>
        </Modal>
      )}
    </DashboardLayout>
  );
};

export default OrganizerDashboard;
