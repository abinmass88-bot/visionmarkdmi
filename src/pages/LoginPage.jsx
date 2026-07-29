import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import MainLayout from '../components/layout/MainLayout';
import Button from '../components/common/Button';
import FormInput from '../components/common/FormInput';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { validateEmail } from '../utils/validators';
import { Heart, Mail, Lock, UserCheck, Shield, Building2 } from 'lucide-react';

const LoginPage = () => {
  const { login, loading } = useAuth();
  const { toast } = useToast();
  const navigate = useNavigate();
  const location = useLocation();

  const [formData, setFormData] = useState({
    email: '',
    password: '',
    role: 'volunteer',
    rememberMe: false
  });
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    const errs = {};
    if (!formData.email) errs.email = 'Email address is required';
    else if (!validateEmail(formData.email)) errs.email = 'Please enter a valid email address';

    if (!formData.password) errs.password = 'Password is required';
    else if (formData.password.length < 4) errs.password = 'Password must be at least 4 characters';

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    try {
      const user = await login(formData.email, formData.password, formData.role);
      toast.success(`Welcome back, ${user.name}!`);

      const targetPath =
        user.role === 'organizer'
          ? '/organizer-dashboard'
          : user.role === 'admin'
          ? '/admin-dashboard'
          : '/volunteer-dashboard';

      const from = location.state?.from?.pathname || targetPath;
      navigate(from, { replace: true });
    } catch (err) {
      toast.error('Invalid credentials. Please try again.');
    }
  };

  // Quick Preset Login Handler for Demo Testing
  const handleQuickLogin = (presetRole) => {
    const emails = {
      volunteer: 'alex.rivera@volunteer.org',
      organizer: 'contact@greenearth.org',
      admin: 'admin@volunteer360.org'
    };
    setFormData({
      email: emails[presetRole],
      password: 'password123',
      role: presetRole,
      rememberMe: true
    });
  };

  return (
    <MainLayout>
      <div className="min-h-[85vh] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-md w-full space-y-8 bg-white dark:bg-slate-900 p-8 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-xl">
          {/* Header */}
          <div className="text-center space-y-2">
            <div className="inline-flex p-3 rounded-2xl bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400">
              <Heart className="w-8 h-8 fill-indigo-600 dark:fill-indigo-400 text-transparent" />
            </div>
            <h2 className="text-2xl font-black text-slate-900 dark:text-white">Sign In to Volunteer360</h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">Access your dashboard, events, and impact record.</p>
          </div>

          {/* Quick Persona Fill Presets */}
          <div className="p-3 bg-slate-50 dark:bg-slate-800/60 rounded-2xl border border-slate-100 dark:border-slate-700/60 space-y-2">
            <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider text-center">
              ⚡ Quick Demo 1-Click Fill:
            </p>
            <div className="grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => handleQuickLogin('volunteer')}
                className="px-2 py-1.5 rounded-lg bg-indigo-100 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300 text-xs font-semibold hover:bg-indigo-200 transition-colors flex items-center justify-center space-x-1"
              >
                <UserCheck className="w-3.5 h-3.5" />
                <span>Volunteer</span>
              </button>
              <button
                type="button"
                onClick={() => handleQuickLogin('organizer')}
                className="px-2 py-1.5 rounded-lg bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 text-xs font-semibold hover:bg-emerald-200 transition-colors flex items-center justify-center space-x-1"
              >
                <Building2 className="w-3.5 h-3.5" />
                <span>Organizer</span>
              </button>
              <button
                type="button"
                onClick={() => handleQuickLogin('admin')}
                className="px-2 py-1.5 rounded-lg bg-rose-100 dark:bg-rose-950 text-rose-700 dark:text-rose-300 text-xs font-semibold hover:bg-rose-200 transition-colors flex items-center justify-center space-x-1"
              >
                <Shield className="w-3.5 h-3.5" />
                <span>Admin</span>
              </button>
            </div>
          </div>

          {/* Login Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <FormInput
              label="Email Address"
              name="email"
              type="email"
              icon={Mail}
              value={formData.email}
              onChange={handleChange}
              error={errors.email}
              placeholder="name@example.com"
              required
            />

            <FormInput
              label="Password"
              name="password"
              type="password"
              icon={Lock}
              value={formData.password}
              onChange={handleChange}
              error={errors.password}
              placeholder="••••••••"
              required
            />

            <FormInput
              label="Login Persona / Role"
              name="role"
              type="select"
              value={formData.role}
              onChange={handleChange}
              options={[
                { value: 'volunteer', label: 'Volunteer Account' },
                { value: 'organizer', label: 'Organizer / Non-Profit' },
                { value: 'admin', label: 'System Administrator' }
              ]}
            />

            <div className="flex items-center justify-between text-xs">
              <label className="flex items-center space-x-2 cursor-pointer text-slate-600 dark:text-slate-300">
                <input
                  type="checkbox"
                  name="rememberMe"
                  checked={formData.rememberMe}
                  onChange={handleChange}
                  className="rounded text-indigo-600 focus:ring-indigo-500"
                />
                <span>Remember me</span>
              </label>
              <a href="#" className="font-semibold text-indigo-600 dark:text-indigo-400 hover:underline">
                Forgot password?
              </a>
            </div>

            <Button
              type="submit"
              variant="primary"
              size="lg"
              isLoading={loading}
              className="w-full mt-2"
            >
              Sign In
            </Button>
          </form>

          {/* Footer link */}
          <div className="text-center text-xs text-slate-500 dark:text-slate-400 pt-2">
            Don't have an account yet?{' '}
            <Link to="/signup" className="font-bold text-indigo-600 dark:text-indigo-400 hover:underline">
              Create an account
            </Link>
          </div>
        </div>
      </div>
    </MainLayout>
  );
};

export default LoginPage;
