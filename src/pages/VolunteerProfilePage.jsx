import React, { useState } from 'react';
import MainLayout from '../components/layout/MainLayout';
import Card from '../components/common/Card';
import Button from '../components/common/Button';
import Badge from '../components/common/Badge';
import Modal from '../components/common/Modal';
import FormInput from '../components/common/FormInput';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { MapPin, Mail, Phone, Calendar, Edit3, Award, Sparkles, CheckCircle2 } from 'lucide-react';

const VolunteerProfilePage = () => {
  const { user, updateProfile } = useAuth();
  const { toast } = useToast();
  const [editModalOpen, setEditModalOpen] = useState(false);
  const [editForm, setEditForm] = useState({
    name: user?.name || '',
    bio: user?.bio || '',
    location: user?.location || '',
    phone: user?.phone || ''
  });

  const handleSaveProfile = (e) => {
    e.preventDefault();
    updateProfile(editForm);
    toast.success('Profile updated successfully!');
    setEditModalOpen(false);
  };

  return (
    <MainLayout>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
        {/* Profile Header Banner */}
        <Card className="overflow-hidden">
          <div className="h-40 bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-500" />
          <div className="px-6 pb-6 pt-0 relative flex flex-col sm:flex-row sm:items-end justify-between gap-4 -mt-16">
            <div className="flex flex-col sm:flex-row items-center sm:items-end space-y-3 sm:space-y-0 sm:space-x-5 text-center sm:text-left">
              <img
                src={user?.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=250'}
                alt={user?.name}
                className="w-28 h-28 rounded-full object-cover border-4 border-white dark:border-slate-900 shadow-xl"
              />
              <div className="space-y-1 pb-1">
                <div className="flex items-center space-x-2">
                  <h1 className="text-2xl font-black text-slate-900 dark:text-white">{user?.name}</h1>
                  <Badge variant="primary">{user?.rank || 'Gold Champion'}</Badge>
                </div>
                <p className="text-xs text-slate-500 flex items-center justify-center sm:justify-start gap-1">
                  <MapPin className="w-3.5 h-3.5 text-indigo-500" /> {user?.location || 'San Francisco, CA'} • Member since Jan 2024
                </p>
              </div>
            </div>
            <Button variant="outline" icon={Edit3} onClick={() => setEditModalOpen(true)}>Edit Profile</Button>
          </div>
        </Card>

        {/* 2 Column Profile Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Bio & Skills */}
          <div className="space-y-6">
            <Card className="p-6 space-y-4">
              <h3 className="font-bold text-slate-900 dark:text-white text-base">About Me</h3>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {user?.bio || 'Passionate environmentalist and youth mentor. Dedicated to community building and sustainable living.'}
              </p>
            </Card>

            <Card className="p-6 space-y-4">
              <h3 className="font-bold text-slate-900 dark:text-white text-base">Verified Skill Badges</h3>
              <div className="flex flex-wrap gap-2">
                {user?.skills?.map((s, i) => (
                  <span key={i} className="px-3 py-1 bg-indigo-50 dark:bg-indigo-950/50 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800 rounded-xl text-xs font-semibold">
                    ✓ {s}
                  </span>
                )) || <span className="text-xs text-slate-400">First Aid Certified, Event Logistics</span>}
              </div>
            </Card>
          </div>

          {/* Badges Grid & Impact Log */}
          <div className="md:col-span-2 space-y-6">
            <Card className="p-6 space-y-4">
              <h3 className="font-bold text-slate-900 dark:text-white text-base">Achievement Badges</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {user?.badges?.map((b) => (
                  <div key={b.id} className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/60 dark:border-slate-700/60 flex items-center space-x-3">
                    <span className="text-3xl">{b.icon}</span>
                    <div>
                      <h4 className="font-bold text-slate-900 dark:text-white text-sm">{b.name}</h4>
                      <p className="text-xs text-slate-500">{b.description}</p>
                      <p className="text-[10px] text-slate-400 mt-1">Earned: {b.earnedDate}</p>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </div>
      </div>

      {/* Edit Profile Modal */}
      <Modal
        isOpen={editModalOpen}
        onClose={() => setEditModalOpen(false)}
        title="Edit Profile Information"
      >
        <form onSubmit={handleSaveProfile} className="space-y-4">
          <FormInput
            label="Full Name"
            name="name"
            value={editForm.name}
            onChange={(e) => setEditForm(prev => ({ ...prev, name: e.target.value }))}
            required
          />
          <FormInput
            label="Bio / Summary"
            name="bio"
            type="textarea"
            value={editForm.bio}
            onChange={(e) => setEditForm(prev => ({ ...prev, bio: e.target.value }))}
          />
          <FormInput
            label="Location"
            name="location"
            value={editForm.location}
            onChange={(e) => setEditForm(prev => ({ ...prev, location: e.target.value }))}
          />
          <div className="flex justify-end space-x-3 pt-4">
            <Button variant="outline" onClick={() => setEditModalOpen(false)}>Cancel</Button>
            <Button type="submit" variant="primary">Save Changes</Button>
          </div>
        </form>
      </Modal>
    </MainLayout>
  );
};

export default VolunteerProfilePage;
