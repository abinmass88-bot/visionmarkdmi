import React from 'react';
import MainLayout from '../components/layout/MainLayout';
import Card from '../components/common/Card';
import Button from '../components/common/Button';
import Badge from '../components/common/Badge';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { Share2, ExternalLink, Calendar, MapPin, Clock, Award } from 'lucide-react';

const PortfolioPage = () => {
  const { user } = useAuth();
  const { toast } = useToast();

  const handleShare = () => {
    navigator.clipboard?.writeText(window.location.href);
    toast.success('Public portfolio link copied to clipboard!');
  };

  const gallery = [
    { title: 'Ocean Beach Cleanup', date: 'June 2026', img: 'https://images.unsplash.com/photo-1618477461853-cf6ed80faba5?auto=format&fit=crop&q=80&w=600' },
    { title: 'Youth Robotics Workshop', date: 'May 2026', img: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&q=80&w=600' },
    { title: 'Emergency Food Drive', date: 'April 2026', img: 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&q=80&w=600' }
  ];

  return (
    <MainLayout>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-black text-slate-900 dark:text-white">Public Impact Portfolio</h1>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
              Your verified visual showcase to share with recruiters, schools, and non-profit partners.
            </p>
          </div>
          <Button variant="primary" icon={Share2} onClick={handleShare}>
            Share Portfolio Link
          </Button>
        </div>

        {/* Portfolio Showcase Card */}
        <Card className="p-8 space-y-8 bg-white dark:bg-slate-900">
          <div className="flex items-center space-x-6 pb-6 border-b border-slate-100 dark:border-slate-800">
            <img
              src={user?.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=250'}
              className="w-20 h-20 rounded-full object-cover shadow-md"
            />
            <div>
              <h2 className="text-2xl font-black text-slate-900 dark:text-white">{user?.name}</h2>
              <p className="text-xs text-slate-500">{user?.bio}</p>
              <div className="flex items-center space-x-2 mt-2">
                <Badge variant="success">Verified Portfolio</Badge>
                <span className="text-xs text-slate-400 font-semibold">{user?.hoursCount || 142} Total Hours Logged</span>
              </div>
            </div>
          </div>

          {/* Photo Gallery */}
          <div className="space-y-4">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">Initiatives & Visual Highlights</h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {gallery.map((g, i) => (
                <div key={i} className="group relative rounded-2xl overflow-hidden shadow-sm border border-slate-200 dark:border-slate-800">
                  <img src={g.img} alt={g.title} className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300" />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent flex flex-col justify-end p-4 text-white">
                    <p className="font-bold text-sm">{g.title}</p>
                    <p className="text-[10px] text-slate-300">{g.date}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Card>
      </div>
    </MainLayout>
  );
};

export default PortfolioPage;
