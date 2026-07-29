import React, { useState } from 'react';
import DashboardLayout from '../components/layout/DashboardLayout';
import Card from '../components/common/Card';
import Button from '../components/common/Button';
import Badge from '../components/common/Badge';
import DataTable from '../components/common/DataTable';
import { useToast } from '../context/ToastContext';
import { MOCK_USERS } from '../services/mockData';
import { Shield, ShieldAlert, Users, CheckCircle, Lock, Ban, Activity } from 'lucide-react';

const AdminDashboard = () => {
  const { toast } = useToast();
  const [users, setUsers] = useState([
    ...MOCK_USERS,
    { id: 'vol-2', name: 'Maria Santos', email: 'maria.s@example.com', role: 'volunteer', status: 'Active' },
    { id: 'org-2', name: 'FutureMinds Tech Initiative', email: 'hello@futureminds.org', role: 'organizer', status: 'Active' },
    { id: 'vol-3', name: 'James Wilson', email: 'jwilson@test.com', role: 'volunteer', status: 'Flagged' }
  ]);

  const toggleUserStatus = (userId) => {
    setUsers(prev =>
      prev.map(u => {
        if (u.id === userId) {
          const nextStatus = u.status === 'Active' ? 'Suspended' : 'Active';
          toast.info(`User ${u.name} status changed to ${nextStatus}`);
          return { ...u, status: nextStatus };
        }
        return u;
      })
    );
  };

  const userColumns = [
    {
      header: 'User / Account',
      accessor: 'name',
      render: (row) => (
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 rounded-full bg-slate-200 dark:bg-slate-700 flex items-center justify-center font-bold text-xs">
            {row.name.charAt(0)}
          </div>
          <div>
            <p className="font-bold text-slate-900 dark:text-white">{row.name}</p>
            <p className="text-xs text-slate-400">{row.email}</p>
          </div>
        </div>
      )
    },
    {
      header: 'Role',
      accessor: 'role',
      render: (row) => (
        <Badge variant={row.role === 'admin' ? 'purple' : row.role === 'organizer' ? 'primary' : 'default'}>
          {row.role}
        </Badge>
      )
    },
    {
      header: 'Status',
      accessor: 'status',
      render: (row) => (
        <Badge variant={row.status === 'Suspended' ? 'danger' : row.status === 'Flagged' ? 'warning' : 'success'}>
          {row.status || 'Active'}
        </Badge>
      )
    },
    {
      header: 'Actions',
      render: (row) => (
        <Button
          variant={row.status === 'Suspended' ? 'success' : 'danger'}
          size="sm"
          onClick={() => toggleUserStatus(row.id)}
        >
          {row.status === 'Suspended' ? 'Unsuspend' : 'Suspend'}
        </Button>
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
              Platform Administration 🛡️
            </h1>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
              Global system monitoring, verification controls, and user governance.
            </p>
          </div>
          <Badge variant="purple" size="lg">System Operational 100%</Badge>
        </div>

        {/* Global Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card className="p-6">
            <p className="text-xs font-semibold text-slate-400 uppercase">Total Volunteers</p>
            <p className="text-3xl font-black text-slate-900 dark:text-white mt-1">12,450</p>
          </Card>
          <Card className="p-6">
            <p className="text-xs font-semibold text-slate-400 uppercase">Verified Non-Profits</p>
            <p className="text-3xl font-black text-emerald-600 dark:text-emerald-400 mt-1">840</p>
          </Card>
          <Card className="p-6">
            <p className="text-xs font-semibold text-slate-400 uppercase">Flagged Reports</p>
            <p className="text-3xl font-black text-rose-600 dark:text-rose-400 mt-1">3</p>
          </Card>
          <Card className="p-6">
            <p className="text-xs font-semibold text-slate-400 uppercase">System Uptime</p>
            <p className="text-3xl font-black text-indigo-600 dark:text-indigo-400 mt-1">99.98%</p>
          </Card>
        </div>

        {/* User Governance Table */}
        <div className="space-y-4">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">User Directory & Status Controls</h2>
          <DataTable columns={userColumns} data={users} pageSize={5} />
        </div>
      </div>
    </DashboardLayout>
  );
};

export default AdminDashboard;
