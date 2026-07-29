import React, { useState } from 'react';
import DashboardLayout from '../components/layout/DashboardLayout';
import Card from '../components/common/Card';
import Button from '../components/common/Button';
import FormInput from '../components/common/FormInput';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { useToast } from '../context/ToastContext';
import { User, Lock, Bell, Moon, Sun, Shield } from 'lucide-react';

const SettingsPage = () => {
  const { user, updateProfile } = useAuth();
  const { darkMode, toggleTheme } = useTheme();
  const { toast } = useToast();

  const [activeTab, setActiveTab] = useState('account');
  const [passwords, setPasswords] = useState({ current: '', next: '', confirm: '' });

  const handlePasswordUpdate = (e) => {
    e.preventDefault();
    if (passwords.next !== passwords.confirm) {
      toast.error('New passwords do not match!');
      return;
    }
    toast.success('Password changed successfully!');
    setPasswords({ current: '', next: '', confirm: '' });
  };

  return (
    <DashboardLayout>
      <div className="max-w-4xl mx-auto space-y-6">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">Account Settings ⚙️</h1>
          <p className="text-sm text-slate-500">Manage security credentials, appearance, and notifications.</p>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-slate-200 dark:border-slate-800 space-x-6 text-sm font-semibold">
          <button
            onClick={() => setActiveTab('account')}
            className={`pb-3 transition-colors ${activeTab === 'account' ? 'border-b-2 border-indigo-600 text-indigo-600 dark:text-indigo-400 font-bold' : 'text-slate-500 hover:text-slate-900'}`}
          >
            Account Details
          </button>
          <button
            onClick={() => setActiveTab('security')}
            className={`pb-3 transition-colors ${activeTab === 'security' ? 'border-b-2 border-indigo-600 text-indigo-600 dark:text-indigo-400 font-bold' : 'text-slate-500 hover:text-slate-900'}`}
          >
            Security & Password
          </button>
          <button
            onClick={() => setActiveTab('appearance')}
            className={`pb-3 transition-colors ${activeTab === 'appearance' ? 'border-b-2 border-indigo-600 text-indigo-600 dark:text-indigo-400 font-bold' : 'text-slate-500 hover:text-slate-900'}`}
          >
            Appearance
          </button>
        </div>

        {/* Tab Content */}
        {activeTab === 'account' && (
          <Card className="p-6 space-y-4">
            <h3 className="font-bold text-slate-900 dark:text-white">Personal Info</h3>
            <FormInput label="Full Name" value={user?.name || ''} readOnly />
            <FormInput label="Email" value={user?.email || ''} readOnly />
            <FormInput label="Role" value={user?.role || 'volunteer'} readOnly />
          </Card>
        )}

        {activeTab === 'security' && (
          <Card className="p-6 space-y-4">
            <h3 className="font-bold text-slate-900 dark:text-white">Change Password</h3>
            <form onSubmit={handlePasswordUpdate} className="space-y-4 max-w-md">
              <FormInput
                label="Current Password"
                type="password"
                value={passwords.current}
                onChange={(e) => setPasswords(prev => ({ ...prev, current: e.target.value }))}
                required
              />
              <FormInput
                label="New Password"
                type="password"
                value={passwords.next}
                onChange={(e) => setPasswords(prev => ({ ...prev, next: e.target.value }))}
                required
              />
              <FormInput
                label="Confirm New Password"
                type="password"
                value={passwords.confirm}
                onChange={(e) => setPasswords(prev => ({ ...prev, confirm: e.target.value }))}
                required
              />
              <Button type="submit" variant="primary">Update Password</Button>
            </form>
          </Card>
        )}

        {activeTab === 'appearance' && (
          <Card className="p-6 space-y-4">
            <h3 className="font-bold text-slate-900 dark:text-white">Theme & Display</h3>
            <div className="flex items-center justify-between p-4 rounded-xl bg-slate-50 dark:bg-slate-800">
              <div>
                <p className="font-bold text-sm text-slate-900 dark:text-white">Dark Mode</p>
                <p className="text-xs text-slate-400">Toggle dark high-contrast visual theme.</p>
              </div>
              <Button variant="outline" onClick={toggleTheme}>
                {darkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4" />}
                <span className="ml-2">{darkMode ? 'Light' : 'Dark'}</span>
              </Button>
            </div>
          </Card>
        )}
      </div>
    </DashboardLayout>
  );
};

export default SettingsPage;
