import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import MainLayout from '../components/layout/MainLayout';
import Button from '../components/common/Button';
import Card from '../components/common/Card';
import Badge from '../components/common/Badge';
import { SkeletonCard } from '../components/common/Skeleton';
import { mockApiService } from '../services/api';
import {
  Sparkles,
  Heart,
  Award,
  FileText,
  Users,
  CheckCircle2,
  ArrowRight,
  Shield,
  Clock,
  TrendingUp,
  MapPin
} from 'lucide-react';

const LandingPage = () => {
  const [featuredEvents, setFeaturedEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    mockApiService.getEvents().then(res => {
      setFeaturedEvents(res.slice(0, 3));
      setLoading(false);
    });
  }, []);

  return (
    <MainLayout>
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-12 pb-20 md:pt-20 md:pb-28">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-96 bg-gradient-to-b from-indigo-500/10 via-purple-500/5 to-transparent blur-3xl -z-10" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-indigo-50 dark:bg-indigo-950/60 border border-indigo-200 dark:border-indigo-800 text-indigo-700 dark:text-indigo-300 text-xs font-semibold mb-6 animate-fade-in">
            <Sparkles className="w-4 h-4 text-amber-500" />
            <span>Next-Gen Volunteering & Impact Tracking Platform</span>
          </div>

          <h1 className="text-4xl sm:text-6xl font-extrabold text-slate-900 dark:text-white tracking-tight leading-tight max-w-4xl mx-auto">
            Turn Your Compassion Into <span className="gradient-text">Verified Global Impact</span>
          </h1>

          <p className="mt-6 text-lg sm:text-xl text-slate-600 dark:text-slate-300 max-w-2xl mx-auto font-normal">
            Discover meaningful volunteer events, track verified community hours, earn digital certificates, and auto-build a stunning volunteer resume.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to="/events" className="w-full sm:w-auto">
              <Button variant="primary" size="lg" icon={ArrowRight} className="w-full">
                Explore Opportunities
              </Button>
            </Link>
            <Link to="/signup" className="w-full sm:w-auto">
              <Button variant="outline" size="lg" className="w-full">
                Register as Organization
              </Button>
            </Link>
          </div>

          {/* Impact Stats Banner */}
          <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 p-6 rounded-3xl glass-panel border border-slate-200/80 dark:border-slate-800">
            <div>
              <p className="text-3xl font-black text-indigo-600 dark:text-indigo-400">150,000+</p>
              <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 mt-1 uppercase tracking-wider">Hours Volunteered</p>
            </div>
            <div>
              <p className="text-3xl font-black text-purple-600 dark:text-purple-400">12,400+</p>
              <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 mt-1 uppercase tracking-wider">Active Volunteers</p>
            </div>
            <div>
              <p className="text-3xl font-black text-emerald-600 dark:text-emerald-400">840+</p>
              <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 mt-1 uppercase tracking-wider">NGO Partners</p>
            </div>
            <div>
              <p className="text-3xl font-black text-amber-600 dark:text-amber-400">$4.5M+</p>
              <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 mt-1 uppercase tracking-wider">Economic Value</p>
            </div>
          </div>
        </div>
      </section>

      {/* Feature Breakdown Grid */}
      <section className="py-16 bg-white dark:bg-slate-900 border-y border-slate-200/80 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-3xl font-bold text-slate-900 dark:text-white">Why Change-Makers Choose Volunteer360</h2>
            <p className="text-slate-500 dark:text-slate-400 mt-2 text-sm">Everything you need to discover, organize, and showcase your community achievements.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card hoverEffect className="p-8">
              <div className="w-12 h-12 rounded-2xl bg-indigo-100 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 flex items-center justify-center mb-6">
                <Heart className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">Smart Event Matching</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
                Filter local and remote volunteer projects based on your skills, preferred cause areas, and availability schedule.
              </p>
            </Card>

            <Card hoverEffect className="p-8">
              <div className="w-12 h-12 rounded-2xl bg-purple-100 dark:bg-purple-950/60 text-purple-600 dark:text-purple-400 flex items-center justify-center mb-6">
                <Award className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">Verified Certificates</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
                Automatically generate cryptographic QR-verified certificates of participation for school credits and career advancement.
              </p>
            </Card>

            <Card hoverEffect className="p-8">
              <div className="w-12 h-12 rounded-2xl bg-emerald-100 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mb-6">
                <FileText className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">Automated Resume Builder</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
                Transform your verified volunteering hours and skills into an executive-grade PDF resume ready for job applications.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* Featured Events Grid */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-8">
            <div>
              <h2 className="text-3xl font-bold text-slate-900 dark:text-white">Urgent Community Needs</h2>
              <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">High priority volunteer opportunities ready for application.</p>
            </div>
            <Link to="/events" className="mt-4 md:mt-0">
              <Button variant="ghost" icon={ArrowRight}>View All Events</Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {loading ? (
              <>
                <SkeletonCard />
                <SkeletonCard />
                <SkeletonCard />
              </>
            ) : (
              featuredEvents.map((evt) => (
                <Card key={evt.id} hoverEffect className="overflow-hidden flex flex-col">
                  <div className="relative h-48 overflow-hidden">
                    <img src={evt.banner} alt={evt.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                    <div className="absolute top-3 left-3">
                      <Badge variant="primary">{evt.category}</Badge>
                    </div>
                    {evt.urgency === 'Urgent' && (
                      <div className="absolute top-3 right-3">
                        <Badge variant="danger">Urgent</Badge>
                      </div>
                    )}
                  </div>
                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="text-lg font-bold text-slate-900 dark:text-white line-clamp-1">{evt.title}</h3>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5 text-indigo-500" /> {evt.location}
                      </p>
                      <p className="text-sm text-slate-600 dark:text-slate-300 mt-3 line-clamp-2">{evt.description}</p>
                    </div>
                    <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                      <span className="text-xs font-semibold text-slate-500">{evt.spotsTotal - evt.spotsTaken} spots left</span>
                      <Link to={`/events/${evt.id}`}>
                        <Button variant="primary" size="sm">View Details</Button>
                      </Link>
                    </div>
                  </div>
                </Card>
              ))
            )}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-indigo-900 via-purple-900 to-slate-900 text-white">
        <div className="max-w-4xl mx-auto px-4 text-center space-y-6">
          <h2 className="text-3xl sm:text-4xl font-extrabold">Ready to Make Your Mark on the World?</h2>
          <p className="text-indigo-200 text-base max-w-2xl mx-auto">
            Join thousands of volunteers and organizers using Volunteer360 to power community transformation.
          </p>
          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to="/signup">
              <Button variant="primary" size="lg" className="w-full sm:w-auto bg-white text-indigo-900 hover:bg-slate-100 shadow-xl">
                Create Free Account
              </Button>
            </Link>
            <Link to="/login">
              <Button variant="outline" size="lg" className="w-full sm:w-auto border-white/30 text-white hover:bg-white/10">
                Sign In
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </MainLayout>
  );
};

export default LandingPage;
