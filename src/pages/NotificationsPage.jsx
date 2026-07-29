import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import DashboardLayout from '../components/layout/DashboardLayout';
import Card from '../components/common/Card';
import Button from '../components/common/Button';
import Badge from '../components/common/Badge';
import { mockApiService } from '../services/api';
import { useToast } from '../context/ToastContext';
import { Bell, Check, CheckCheck, Sparkles, Award, Clock, ArrowRight } from 'lucide-react';

const NotificationsPage = () => {
  const { toast } = useToast();
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    mockApiService.getNotifications().then(res => {
      setNotifications(res);
      setLoading(false);
    });
  }, []);

  const handleMarkRead = async (id) => {
    const updated = await mockApiService.markNotificationRead(id);
    setNotifications([...updated]);
    toast.info('Notification marked as read');
  };

  const handleMarkAllRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
    toast.success('All notifications marked as read');
  };

  return (
    <DashboardLayout>
      <div className="max-w-4xl mx-auto space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">Notification Center 🔔</h1>
            <p className="text-sm text-slate-500">Stay updated on your application status, event reminders, and badges.</p>
          </div>
          <Button variant="outline" size="sm" icon={CheckCheck} onClick={handleMarkAllRead}>
            Mark All Read
          </Button>
        </div>

        <div className="space-y-3">
          {notifications.map((n) => (
            <Card
              key={n.id}
              className={`p-5 flex items-start justify-between transition-colors ${
                !n.read ? 'border-l-4 border-l-indigo-600 bg-indigo-50/20 dark:bg-indigo-950/20' : ''
              }`}
            >
              <div className="flex items-start space-x-3.5">
                <div className={`p-2.5 rounded-xl shrink-0 ${
                  n.type === 'success' ? 'bg-emerald-100 text-emerald-600 dark:bg-emerald-950' : 'bg-indigo-100 text-indigo-600 dark:bg-indigo-950'
                }`}>
                  <Bell className="w-5 h-5" />
                </div>
                <div className="space-y-1">
                  <div className="flex items-center space-x-2">
                    <h4 className="font-bold text-slate-900 dark:text-white text-sm">{n.title}</h4>
                    {!n.read && <Badge variant="primary" size="sm">New</Badge>}
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-300">{n.message}</p>
                  <p className="text-[10px] text-slate-400 mt-1">{n.timestamp}</p>
                </div>
              </div>

              <div className="flex items-center space-x-2">
                {!n.read && (
                  <button
                    onClick={() => handleMarkRead(n.id)}
                    className="p-1.5 rounded-lg text-slate-400 hover:text-indigo-600 hover:bg-slate-100 dark:hover:bg-slate-800"
                    title="Mark as read"
                  >
                    <Check className="w-4 h-4" />
                  </button>
                )}
                {n.link && (
                  <Link to={n.link}>
                    <Button variant="ghost" size="sm" icon={ArrowRight}>View</Button>
                  </Link>
                )}
              </div>
            </Card>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
};

export default NotificationsPage;
