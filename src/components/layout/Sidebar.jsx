import React from 'react';
import { NavLink } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import {
  LayoutDashboard,
  Calendar,
  Award,
  FileText,
  Briefcase,
  BarChart3,
  Bell,
  Settings,
  Users,
  ShieldCheck,
  CheckCircle2,
  FolderKanban
} from 'lucide-react';

const Sidebar = () => {
  const { role } = useAuth();

  const volunteerLinks = [
    { label: 'Overview', path: '/volunteer-dashboard', icon: LayoutDashboard },
    { label: 'Find Events', path: '/events', icon: Calendar },
    { label: 'My Certificates', path: '/certificates', icon: Award },
    { label: 'Impact Portfolio', path: '/portfolio', icon: Briefcase },
    { label: 'Resume Builder', path: '/resume-builder', icon: FileText },
    { label: 'Notifications', path: '/notifications', icon: Bell },
    { label: 'Settings', path: '/settings', icon: Settings }
  ];

  const organizerLinks = [
    { label: 'Dashboard', path: '/organizer-dashboard', icon: LayoutDashboard },
    { label: 'My Events', path: '/events', icon: FolderKanban },
    { label: 'Analytics', path: '/analytics', icon: BarChart3 },
    { label: 'Notifications', path: '/notifications', icon: Bell },
    { label: 'Settings', path: '/settings', icon: Settings }
  ];

  const adminLinks = [
    { label: 'Platform Control', path: '/admin-dashboard', icon: ShieldCheck },
    { label: 'Analytics', path: '/analytics', icon: BarChart3 },
    { label: 'User Directory', path: '/leaderboard', icon: Users },
    { label: 'Notifications', path: '/notifications', icon: Bell },
    { label: 'Settings', path: '/settings', icon: Settings }
  ];

  const links = role === 'organizer' ? organizerLinks : role === 'admin' ? adminLinks : volunteerLinks;

  return (
    <aside className="w-64 shrink-0 bg-white dark:bg-slate-900 border-r border-slate-200/80 dark:border-slate-800 min-h-[calc(100vh-4rem)] p-4 hidden md:block">
      <div className="space-y-6">
        {/* Role Tag Banner */}
        <div className="px-3 py-2.5 rounded-xl bg-indigo-50/70 dark:bg-indigo-950/40 border border-indigo-100 dark:border-indigo-900/50 flex items-center space-x-2">
          <div className="w-2.5 h-2.5 rounded-full bg-indigo-500 animate-pulse" />
          <span className="text-xs font-bold uppercase tracking-wider text-indigo-700 dark:text-indigo-300">
            {role} Portal
          </span>
        </div>

        {/* Navigation Items */}
        <nav className="space-y-1">
          {links.map((link) => {
            const Icon = link.icon;
            return (
              <NavLink
                key={link.path}
                to={link.path}
                className={({ isActive }) =>
                  `flex items-center space-x-3 px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                    isActive
                      ? 'bg-indigo-600 text-white shadow-md shadow-indigo-500/20'
                      : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`
                }
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span>{link.label}</span>
              </NavLink>
            );
          })}
        </nav>
      </div>
    </aside>
  );
};

export default Sidebar;
