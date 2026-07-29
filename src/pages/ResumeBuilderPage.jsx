import React, { useState } from 'react';
import MainLayout from '../components/layout/MainLayout';
import Card from '../components/common/Card';
import Button from '../components/common/Button';
import FormInput from '../components/common/FormInput';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { Printer, Download, Sparkles, FileText, CheckCircle2 } from 'lucide-react';

const ResumeBuilderPage = () => {
  const { user } = useAuth();
  const { toast } = useToast();

  const [resumeData, setResumeData] = useState({
    name: user?.name || 'Alex Rivera',
    email: user?.email || 'alex.rivera@volunteer.org',
    phone: user?.phone || '+1 (555) 234-5678',
    location: user?.location || 'San Francisco, CA',
    summary: 'Dedicated community leader with over 140+ verified volunteer hours in environmental restoration and youth education. Demonstrated expertise in emergency logistics and team coordination.',
    skills: user?.skills?.join(', ') || 'Community Outreach, First Aid, Event Logistics, Youth Mentorship',
    experience: [
      {
        role: 'Lead Coastal Restoration Volunteer',
        org: 'GreenEarth Alliance',
        dates: 'Jan 2024 - Present',
        description: 'Coordinated beach cleanup drives, managed volunteer sign-ins for 50+ participants, and planted native dune grasses.'
      },
      {
        role: 'STEM Workshop Teaching Assistant',
        org: 'FutureMinds Tech Initiative',
        dates: 'Mar 2024 - Present',
        description: 'Mentored middle school students in basic Python programming and robotics hardware assembly.'
      }
    ]
  });

  const handlePrint = () => {
    toast.info('Opening print dialog for resume export...');
    window.print();
  };

  return (
    <MainLayout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-black text-slate-900 dark:text-white">Volunteer Resume Builder 📄</h1>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
              Transform your verified community service hours into a professional CV document.
            </p>
          </div>
          <Button variant="primary" icon={Printer} onClick={handlePrint}>
            Export / Print PDF
          </Button>
        </div>

        {/* Split Screen Layout: Left Form Editor, Right Live Preview */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left Form Editor */}
          <Card className="p-6 space-y-6">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white border-b border-slate-100 dark:border-slate-800 pb-3">
              Edit Resume Content
            </h3>

            <div className="space-y-4">
              <FormInput
                label="Full Name"
                value={resumeData.name}
                onChange={(e) => setResumeData(prev => ({ ...prev, name: e.target.value }))}
              />

              <div className="grid grid-cols-2 gap-4">
                <FormInput
                  label="Email"
                  value={resumeData.email}
                  onChange={(e) => setResumeData(prev => ({ ...prev, email: e.target.value }))}
                />
                <FormInput
                  label="Phone"
                  value={resumeData.phone}
                  onChange={(e) => setResumeData(prev => ({ ...prev, phone: e.target.value }))}
                />
              </div>

              <FormInput
                label="Professional Summary"
                type="textarea"
                rows={3}
                value={resumeData.summary}
                onChange={(e) => setResumeData(prev => ({ ...prev, summary: e.target.value }))}
              />

              <FormInput
                label="Key Skills (Comma Separated)"
                value={resumeData.skills}
                onChange={(e) => setResumeData(prev => ({ ...prev, skills: e.target.value }))}
              />
            </div>
          </Card>

          {/* Right Printable Resume Preview Document */}
          <div className="printable-area bg-white text-slate-900 p-8 rounded-3xl border border-slate-300 shadow-2xl space-y-6 min-h-[600px]">
            {/* Resume Header */}
            <div className="border-b-2 border-slate-900 pb-4">
              <h2 className="text-3xl font-black uppercase tracking-tight text-slate-900">{resumeData.name}</h2>
              <p className="text-xs text-slate-600 mt-1 font-semibold">
                {resumeData.email} • {resumeData.phone} • {resumeData.location}
              </p>
            </div>

            {/* Summary */}
            <div className="space-y-1">
              <h3 className="text-xs font-bold uppercase tracking-wider text-indigo-700">Volunteer Executive Summary</h3>
              <p className="text-xs text-slate-700 leading-relaxed">{resumeData.summary}</p>
            </div>

            {/* Verified Hours Callout */}
            <div className="p-3 bg-slate-100 rounded-xl border border-slate-200 flex items-center justify-between text-xs font-bold">
              <span>Verified Volunteer360 Hours Logged:</span>
              <span className="text-indigo-700 text-sm">{user?.hoursCount || 142} Hours</span>
            </div>

            {/* Experience */}
            <div className="space-y-3">
              <h3 className="text-xs font-bold uppercase tracking-wider text-indigo-700 border-b border-slate-200 pb-1">
                Volunteer Experience & Leadership
              </h3>
              {resumeData.experience.map((exp, i) => (
                <div key={i} className="space-y-1">
                  <div className="flex items-center justify-between text-xs font-bold text-slate-900">
                    <span>{exp.role} — <span className="text-indigo-600">{exp.org}</span></span>
                    <span className="text-slate-400 font-mono text-[10px]">{exp.dates}</span>
                  </div>
                  <p className="text-xs text-slate-600">{exp.description}</p>
                </div>
              ))}
            </div>

            {/* Skills */}
            <div className="space-y-1 pt-2">
              <h3 className="text-xs font-bold uppercase tracking-wider text-indigo-700">Core Competencies & Certifications</h3>
              <p className="text-xs text-slate-700 font-medium">{resumeData.skills}</p>
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  );
};

export default ResumeBuilderPage;
