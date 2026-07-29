import React, { useState, useEffect } from 'react';
import DashboardLayout from '../components/layout/DashboardLayout';
import Card from '../components/common/Card';
import { mockApiService } from '../services/api';
import { BarChart3, TrendingUp, PieChart, Clock, Users, ShieldCheck } from 'lucide-react';

const AnalyticsPage = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    mockApiService.getAnalytics().then(res => {
      setData(res);
      setLoading(false);
    });
  }, []);

  return (
    <DashboardLayout>
      <div className="space-y-8">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
            Impact Analytics & Metrics 📊
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Real-time breakdown of community participation, cause distribution, and economic value created.
          </p>
        </div>

        {/* Global Impact Summary */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card className="p-6">
            <p className="text-xs font-semibold text-slate-400 uppercase">Total Volunteers Engaged</p>
            <p className="text-3xl font-black text-indigo-600 dark:text-indigo-400 mt-1">
              {data?.impactMetrics?.totalVolunteers.toLocaleString() || '12,450'}
            </p>
          </Card>

          <Card className="p-6">
            <p className="text-xs font-semibold text-slate-400 uppercase">Total Hours Logged</p>
            <p className="text-3xl font-black text-purple-600 dark:text-purple-400 mt-1">
              {data?.impactMetrics?.totalHoursLogged.toLocaleString() || '158,400'} hrs
            </p>
          </Card>

          <Card className="p-6">
            <p className="text-xs font-semibold text-slate-400 uppercase">Economic Value Generated</p>
            <p className="text-3xl font-black text-emerald-600 dark:text-emerald-400 mt-1">
              {data?.impactMetrics?.economicValueGenerated || '$4,593,600'}
            </p>
          </Card>

          <Card className="p-6">
            <p className="text-xs font-semibold text-slate-400 uppercase">Active Organizations</p>
            <p className="text-3xl font-black text-amber-500 mt-1">
              {data?.impactMetrics?.totalOrganizations || 840}
            </p>
          </Card>
        </div>

        {/* Charts Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Monthly Trend Area Chart */}
          <Card className="p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-slate-900 dark:text-white text-base">Monthly Volunteering Hours Trend</h3>
              <span className="text-xs font-semibold text-indigo-600 bg-indigo-50 dark:bg-indigo-950 px-2.5 py-1 rounded-lg">+18% YoY</span>
            </div>

            {/* Custom SVG Bar/Area Chart */}
            <div className="h-64 flex items-end justify-between space-x-2 pt-8 px-2 border-b border-slate-200 dark:border-slate-800">
              {data?.monthlyHours?.map((item, idx) => {
                const maxVal = 160;
                const heightPercent = Math.round((item.hours / maxVal) * 100);
                return (
                  <div key={idx} className="flex-1 flex flex-col items-center space-y-2 group">
                    <div className="text-[10px] font-bold text-slate-400 opacity-0 group-hover:opacity-100 transition-opacity">
                      {item.hours}h
                    </div>
                    <div className="w-full bg-slate-100 dark:bg-slate-800 rounded-t-xl h-full flex items-end overflow-hidden">
                      <div
                        className="w-full bg-gradient-to-t from-indigo-600 to-purple-500 rounded-t-xl transition-all duration-500 group-hover:brightness-110"
                        style={{ height: `${heightPercent}%` }}
                      />
                    </div>
                    <span className="text-xs font-semibold text-slate-500">{item.month}</span>
                  </div>
                );
              })}
            </div>
          </Card>

          {/* Category Distribution Breakdown */}
          <Card className="p-6 space-y-4">
            <h3 className="font-bold text-slate-900 dark:text-white text-base">Impact Hours by Cause Category</h3>

            <div className="space-y-4 pt-4">
              {data?.categoryBreakdown?.map((cat, idx) => (
                <div key={idx} className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs font-semibold">
                    <span className="text-slate-700 dark:text-slate-300">{cat.category}</span>
                    <span className="font-bold" style={{ color: cat.color }}>{cat.percentage}%</span>
                  </div>
                  <div className="w-full bg-slate-100 dark:bg-slate-800 rounded-full h-3 overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-500"
                      style={{ width: `${cat.percentage}%`, backgroundColor: cat.color }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default AnalyticsPage;
