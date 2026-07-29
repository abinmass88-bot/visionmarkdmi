import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, Github, Twitter, Linkedin, Mail } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-slate-900 text-slate-300 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand Col */}
          <div className="space-y-4 md:col-span-1">
            <Link to="/" className="flex items-center space-x-2">
              <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center text-white">
                <Heart className="w-4 h-4 fill-white" />
              </div>
              <span className="text-lg font-bold text-white tracking-tight">Volunteer360</span>
            </Link>
            <p className="text-xs text-slate-400 leading-relaxed">
              Empowering global volunteers, community leaders, and non-profits with verified impact tracking, automated certificates, and automated volunteer resume generation.
            </p>
            <div className="flex items-center space-x-3 text-slate-400">
              <a href="#" className="hover:text-white transition-colors"><Twitter className="w-4 h-4" /></a>
              <a href="#" className="hover:text-white transition-colors"><Github className="w-4 h-4" /></a>
              <a href="#" className="hover:text-white transition-colors"><Linkedin className="w-4 h-4" /></a>
            </div>
          </div>

          {/* Platform Links */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-100 mb-3">Platform</h4>
            <ul className="space-y-2 text-xs">
              <li><Link to="/events" className="hover:text-white transition-colors">Explore Opportunities</Link></li>
              <li><Link to="/leaderboard" className="hover:text-white transition-colors">Community Leaderboard</Link></li>
              <li><Link to="/community" className="hover:text-white transition-colors">Social Feed</Link></li>
              <li><Link to="/resume-builder" className="hover:text-white transition-colors">Resume Generator</Link></li>
            </ul>
          </div>

          {/* Roles */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-100 mb-3">For Organizations</h4>
            <ul className="space-y-2 text-xs">
              <li><Link to="/signup" className="hover:text-white transition-colors">Post an Event</Link></li>
              <li><Link to="/organizer-dashboard" className="hover:text-white transition-colors">Organizer Portal</Link></li>
              <li><Link to="/analytics" className="hover:text-white transition-colors">Impact Analytics</Link></li>
              <li><Link to="/login" className="hover:text-white transition-colors">Partner Verification</Link></li>
            </ul>
          </div>

          {/* Contact / Newsletter */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-100 mb-3">Stay Connected</h4>
            <p className="text-xs text-slate-400 mb-3">Subscribe for weekly volunteering digests and local event alerts.</p>
            <form onSubmit={(e) => e.preventDefault()} className="flex items-center space-x-2">
              <input
                type="email"
                placeholder="Enter email..."
                className="w-full px-3 py-1.5 text-xs bg-slate-800 border border-slate-700 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
              />
              <button
                type="submit"
                className="px-3 py-1.5 text-xs font-semibold bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg transition-colors"
              >
                Join
              </button>
            </form>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-slate-800/80 flex flex-col md:flex-row items-center justify-between text-xs text-slate-500">
          <p>© 2026 Volunteer360 Platform Inc. All rights reserved.</p>
          <div className="flex items-center space-x-4 mt-4 md:mt-0">
            <a href="#" className="hover:text-slate-300">Privacy Policy</a>
            <a href="#" className="hover:text-slate-300">Terms of Service</a>
            <a href="#" className="hover:text-slate-300">Cookie Settings</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
