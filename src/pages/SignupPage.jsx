import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import MainLayout from '../components/layout/MainLayout';
import Button from '../components/common/Button';
import FormInput from '../components/common/FormInput';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { validateEmail } from '../utils/validators';
import { User, Mail, Lock, Sparkles, MapPin, Heart } from 'lucide-react';

const SignupPage = () => {
  const { signup, loading } = useAuth();
  const { toast } = useToast();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    role: 'volunteer',
    location: '',
    causes: ['Environment']
  });

  const [errors, setErrors] = useState({});

  const availableCauses = ['Environment', 'Education', 'Disaster Relief', 'Healthcare', 'Animal Welfare', 'Youth Mentorship'];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const toggleCause = (cause) => {
    setFormData(prev => {
      const exists = prev.causes.includes(cause);
      return {
        ...prev,
        causes: exists ? prev.causes.filter(c => c !== cause) : [...prev.causes, cause]
      };
    });
  };

  const validateForm = () => {
    const errs = {};
    if (!formData.name.trim()) errs.name = 'Full name is required';
    if (!formData.email) errs.email = 'Email address is required';
    else if (!validateEmail(formData.email)) errs.email = 'Enter a valid email address';

    if (!formData.password) errs.password = 'Password is required';
    else if (formData.password.length < 6) errs.password = 'Password must be at least 6 characters';

    if (formData.password !== formData.confirmPassword) {
      errs.confirmPassword = 'Passwords do not match';
    }

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    try {
      const user = await signup(formData);
      toast.success(`Account created successfully! Welcome ${user.name}`);
      navigate('/volunteer-dashboard');
    } catch (err) {
      toast.error('Failed to create account. Please try again.');
    }
  };

  return (
    <MainLayout>
      <div className="min-h-[85vh] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-xl w-full space-y-8 bg-white dark:bg-slate-900 p-8 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-xl">
          {/* Header */}
          <div className="text-center space-y-2">
            <div className="inline-flex p-3 rounded-2xl bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400">
              <Sparkles className="w-8 h-8" />
            </div>
            <h2 className="text-2xl font-black text-slate-900 dark:text-white">Join Volunteer360 Today</h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">Start making a difference and building your verified impact profile.</p>
          </div>

          {/* Role selector tabs */}
          <div className="grid grid-cols-2 gap-2 p-1 bg-slate-100 dark:bg-slate-800 rounded-2xl">
            <button
              type="button"
              onClick={() => setFormData(prev => ({ ...prev, role: 'volunteer' }))}
              className={`py-2.5 text-xs font-bold rounded-xl transition-all ${
                formData.role === 'volunteer'
                  ? 'bg-white dark:bg-slate-900 text-indigo-600 dark:text-indigo-400 shadow-sm'
                  : 'text-slate-500 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              I am a Volunteer
            </button>
            <button
              type="button"
              onClick={() => setFormData(prev => ({ ...prev, role: 'organizer' }))}
              className={`py-2.5 text-xs font-bold rounded-xl transition-all ${
                formData.role === 'organizer'
                  ? 'bg-white dark:bg-slate-900 text-indigo-600 dark:text-indigo-400 shadow-sm'
                  : 'text-slate-500 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              I am an Organization
            </button>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <FormInput
              label={formData.role === 'organizer' ? 'Organization Name' : 'Full Name'}
              name="name"
              icon={User}
              value={formData.name}
              onChange={handleChange}
              error={errors.name}
              placeholder={formData.role === 'organizer' ? 'e.g. GreenEarth Alliance' : 'e.g. Alex Rivera'}
              required
            />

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

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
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
                label="Confirm Password"
                name="confirmPassword"
                type="password"
                icon={Lock}
                value={formData.confirmPassword}
                onChange={handleChange}
                error={errors.confirmPassword}
                placeholder="••••••••"
                required
              />
            </div>

            <FormInput
              label="City & State / Location"
              name="location"
              icon={MapPin}
              value={formData.location}
              onChange={handleChange}
              placeholder="San Francisco, CA"
            />

            {/* Preferred Causes Selector */}
            <div className="space-y-2">
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                Select Primary Causes of Interest:
              </label>
              <div className="flex flex-wrap gap-2">
                {availableCauses.map((c) => {
                  const selected = formData.causes.includes(c);
                  return (
                    <button
                      key={c}
                      type="button"
                      onClick={() => toggleCause(c)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all ${
                        selected
                          ? 'bg-indigo-600 text-white border-indigo-600 shadow-sm'
                          : 'bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-indigo-400'
                      }`}
                    >
                      {selected ? '✓ ' : ''}{c}
                    </button>
                  );
                })}
              </div>
            </div>

            <Button
              type="submit"
              variant="primary"
              size="lg"
              isLoading={loading}
              className="w-full mt-4"
            >
              Create Account
            </Button>
          </form>

          <div className="text-center text-xs text-slate-500 dark:text-slate-400 pt-2">
            Already registered?{' '}
            <Link to="/login" className="font-bold text-indigo-600 dark:text-indigo-400 hover:underline">
              Sign in instead
            </Link>
          </div>
        </div>
      </div>
    </MainLayout>
  );
};

export default SignupPage;
