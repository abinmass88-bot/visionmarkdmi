import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { Shield, User, Building2, ChevronUp } from 'lucide-react';

const QuickRoleSwapper = () => {
  const { role, switchRole } = useAuth();
  const { toast } = useToast();
  const [isOpen, setIsOpen] = useState(false);

  const roles = [
    { id: 'volunteer', label: 'Volunteer Persona', icon: User, color: 'bg-indigo-600' },
    { id: 'organizer', label: 'Organizer Persona', icon: Building2, color: 'bg-emerald-600' },
    { id: 'admin', label: 'Admin Persona', icon: Shield, color: 'bg-rose-600' }
  ];

  const handleSelectRole = (rId) => {
    switchRole(rId);
    toast.success(`Switched role to ${rId.toUpperCase()}`);
    setIsOpen(false);
  };

  return (
    <div className="fixed bottom-5 left-5 z-40">
      {/* Dropdown Options */}
      {isOpen && (
        <div className="mb-2 p-2 bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 space-y-1 w-52 animate-scale-up">
          <div className="px-3 py-1.5 text-xs font-bold text-slate-400 uppercase tracking-wider">
            Demo Persona Switcher
          </div>
          {roles.map((r) => {
            const Icon = r.icon;
            const isCurrent = role === r.id;
            return (
              <button
                key={r.id}
                onClick={() => handleSelectRole(r.id)}
                className={`w-full flex items-center space-x-2.5 px-3 py-2 text-xs font-semibold rounded-xl transition-all ${
                  isCurrent
                    ? 'bg-slate-100 dark:bg-slate-800 text-indigo-600 dark:text-indigo-400 font-bold'
                    : 'text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800/50'
                }`}
              >
                <span className={`p-1 rounded-lg text-white ${r.color}`}>
                  <Icon className="w-3.5 h-3.5" />
                </span>
                <span className="capitalize">{r.label}</span>
              </button>
            );
          })}
        </div>
      )}

      {/* Main Floating Trigger Button */}
      <button
        onClick={() => setIsOpen(prev => !prev)}
        className="flex items-center space-x-2 px-3.5 py-2 rounded-full bg-slate-900/90 dark:bg-slate-800/90 text-white text-xs font-semibold shadow-xl hover:bg-slate-900 transition-all border border-white/20 backdrop-blur-md"
      >
        <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
        <span className="uppercase font-mono text-[10px] tracking-wider text-slate-400">Role:</span>
        <span className="capitalize font-bold text-indigo-300">{role}</span>
        <ChevronUp className={`w-3.5 h-3.5 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </button>
    </div>
  );
};

export default QuickRoleSwapper;
