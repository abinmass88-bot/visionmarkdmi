import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import DashboardLayout from '../components/layout/DashboardLayout';
import Card, { CardHeader, CardBody } from '../components/common/Card';
import Button from '../components/common/Button';
import Badge from '../components/common/Badge';
import { SkeletonCard, SkeletonLine } from '../components/common/Skeleton';
import { useAuth } from '../context/AuthContext';
import { mockApiService } from '../services/api';
import {
  Clock,
  Award,
  Calendar,
  Sparkles,
  ArrowUpRight,
  MapPin,
  TrendingUp,
  FileText,
  Briefcase
} from 'lucide-react';

const VolunteerDashboard = () => {
  const { user } = useAuth();
  const [events, setEvents] = useState([]);
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      mockApiService.getEvents(),
      mockApiService.getApplications('volunteer', user?.id)
    ]).then(([evtsRes, appsRes]) => {
      setEvents(evtsRes);
      setApplications(appsRes);
      setLoading(false);
    });
  }, [user]);

  const totalHours = user?.hoursCount || 142;
  const nextMilestone = 200;
  const progressPercent = Math.min(100, Math.round((totalHours / nextMilestone) * 100));

  return (
    <DashboardLayout>
      <div className="space-y-8">
        {/* Welcome Header */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
              Welcome back, {user?.name || 'Alex'}! 👋
            </h1>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
              You are currently ranked as a <span className="font-bold text-indigo-600 dark:text-indigo-400">{user?.rank || 'Gold Champion'}</span> with {totalHours} logged hours.
            </p>
          </div>
          <div className="flex items-center space-x-3">
            <Link to="/events">
              <Button variant="primary" icon={Calendar}>Explore Events</Button>
            </Link>
            <Link to="/resume-builder">
              <Button variant="outline" icon={FileText}>Build Resume</Button>
            </Link>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Hours Logged</p>
                <p className="text-3xl font-black text-slate-900 dark:text-white mt-1">{totalHours} hrs</p>
              </div>
              <div className="p-3 bg-indigo-50 dark:bg-indigo-950/60 rounded-2xl text-indigo-600 dark:text-indigo-400">
                <Clock className="w-6 h-6" />
              </div>
            </div>
            <p className="text-xs text-emerald-600 font-semibold mt-4 flex items-center gap-1">
              <TrendingUp className="w-3.5 h-3.5" /> +14 hrs this month
            </p>
          </Card>

          <Card className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Impact Points</p>
                <p className="text-3xl font-black text-slate-900 dark:text-white mt-1">{user?.impactPoints || 2850}</p>
              </div>
              <div className="p-3 bg-amber-50 dark:bg-amber-950/60 rounded-2xl text-amber-600 dark:text-amber-400">
                <Sparkles className="w-6 h-6" />
              </div>
            </div>
            <p className="text-xs text-slate-400 font-semibold mt-4">Top 5% of Volunteers</p>
          </Card>

          <Card className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Badges Earned</p>
                <p className="text-3xl font-black text-slate-900 dark:text-white mt-1">{user?.badges?.length || 4}</p>
              </div>
              <div className="p-3 bg-purple-50 dark:bg-purple-950/60 rounded-2xl text-purple-600 dark:text-purple-400">
                <Award className="w-6 h-6" />
              </div>
            </div>
            <p className="text-xs text-purple-600 font-semibold mt-4">Eco Warrior & Rapid Responder</p>
          </Card>

          <Card className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Active Applications</p>
                <p className="text-3xl font-black text-slate-900 dark:text-white mt-1">{applications.length}</p>
              </div>
              <div className="p-3 bg-emerald-50 dark:bg-emerald-950/60 rounded-2xl text-emerald-600 dark:text-emerald-400">
                <Briefcase className="w-6 h-6" />
              </div>
            </div>
            <p className="text-xs text-emerald-600 font-semibold mt-4">2 Approved, 1 Pending</p>
          </Card>
        </div>

        {/* Milestone Progress Bar */}
        <Card className="p-6 bg-gradient-to-r from-indigo-900 via-indigo-950 to-slate-900 text-white">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-indigo-300">Next Milestone Tier</span>
              <h3 className="text-xl font-bold mt-1">Road to 200 Hours & Platinum Medal</h3>
            </div>
            <div className="text-right">
              <span className="text-2xl font-black text-amber-400">{progressPercent}%</span>
              <span className="text-xs text-slate-300 block">{totalHours} / {nextMilestone} hrs</span>
            </div>
          </div>
          <div className="w-full bg-slate-800 rounded-full h-3 overflow-hidden">
            <div
              className="bg-gradient-to-r from-indigo-500 to-amber-400 h-full transition-all duration-500 rounded-full"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </Card>

        {/* 2 Column Layout: Applications & Recommendations */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Applications Schedule */}
          <div className="lg:col-span-2 space-y-4">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">Your Volunteering Schedule</h2>
            {loading ? (
              <SkeletonLine className="h-48 w-full" />
            ) : applications.length > 0 ? (
              <div className="space-y-3">
                {applications.map((app) => (
                  <Card key={app.id} className="p-5 flex items-center justify-between hover:border-indigo-300 transition-colors">
                    <div className="space-y-1">
                      <div className="flex items-center space-x-2">
                        <Badge variant={app.status === 'Approved' ? 'success' : 'warning'}>
                          {app.status}
                        </Badge>
                        <span className="text-xs text-slate-400">Applied: {app.appliedDate}</span>
                      </div>
                      <h3 className="font-bold text-slate-900 dark:text-white text-base">{app.eventTitle}</h3>
                      <p className="text-xs text-slate-500 flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5 text-indigo-500" /> Ocean Beach Pier, San Francisco
                      </p>
                    </div>
                    <Link to={`/events/${app.eventId}`}>
                      <Button variant="outline" size="sm" icon={ArrowUpRight}>Details</Button>
                    </Link>
                  </Card>
                ))}
              </div>
            ) : (
              <p className="text-sm text-slate-400">No applications found.</p>
            )}
          </div>

          {/* Quick Badges Showcase */}
          <div className="space-y-4">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">Earned Badges</h2>
            <Card className="p-5 space-y-3">
              {user?.badges?.map((b) => (
                <div key={b.id} className="flex items-center space-x-3 p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/50">
                  <span className="text-2xl">{b.icon}</span>
                  <div>
                    <h4 className="text-sm font-bold text-slate-900 dark:text-white">{b.name}</h4>
                    <p className="text-xs text-slate-500 dark:text-slate-400">{b.description}</p>
                  </div>
                </div>
              ))}
            </Card>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default VolunteerDashboard;
