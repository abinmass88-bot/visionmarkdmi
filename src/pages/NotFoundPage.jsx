import React from 'react';
import { Link } from 'react-router-dom';
import MainLayout from '../components/layout/MainLayout';
import Button from '../components/common/Button';
import { ArrowLeft } from 'lucide-react';

const NotFoundPage = () => {
  return (
    <MainLayout>
      <div className="min-h-[70vh] flex flex-col items-center justify-center text-center px-4 space-y-4">
        <h1 className="text-6xl font-black text-indigo-600 dark:text-indigo-400">404</h1>
        <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Page Not Found</h2>
        <p className="text-sm text-slate-500 max-w-md">
          The page you are looking for doesn't exist or has been moved.
        </p>
        <Link to="/">
          <Button variant="primary" icon={ArrowLeft}>Back to Home</Button>
        </Link>
      </div>
    </MainLayout>
  );
};

export default NotFoundPage;
