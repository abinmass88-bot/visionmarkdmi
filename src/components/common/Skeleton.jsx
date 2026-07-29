import React from 'react';

export const SkeletonLine = ({ className = 'h-4 w-full' }) => (
  <div className={`animate-pulse bg-slate-200 dark:bg-slate-800 rounded-lg ${className}`} />
);

export const SkeletonCard = () => (
  <div className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-4 shadow-sm">
    <div className="animate-pulse bg-slate-200 dark:bg-slate-800 h-40 w-full rounded-xl" />
    <div className="space-y-2">
      <div className="animate-pulse bg-slate-200 dark:bg-slate-800 h-5 w-3/4 rounded-md" />
      <div className="animate-pulse bg-slate-200 dark:bg-slate-800 h-4 w-1/2 rounded-md" />
    </div>
    <div className="flex items-center justify-between pt-2">
      <div className="animate-pulse bg-slate-200 dark:bg-slate-800 h-8 w-24 rounded-lg" />
      <div className="animate-pulse bg-slate-200 dark:bg-slate-800 h-8 w-20 rounded-lg" />
    </div>
  </div>
);

export const SkeletonTable = ({ rows = 5 }) => (
  <div className="w-full space-y-3 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
    <div className="animate-pulse bg-slate-200 dark:bg-slate-800 h-10 w-full rounded-xl" />
    {Array.from({ length: rows }).map((_, i) => (
      <div key={i} className="animate-pulse bg-slate-100 dark:bg-slate-800/50 h-12 w-full rounded-xl" />
    ))}
  </div>
);
