import React, { useEffect, useState } from 'react';
import axios from 'axios';
import ProgressRing from './ProgressRing';

export default function StatsBar() {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    axios.get('/api/progress/stats').then((r) => setStats(r.data)).catch(() => {});
  }, []);

  if (!stats) {
    return (
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="card p-4 animate-pulse">
            <div className="h-8 bg-gym-border rounded w-12 mb-2" />
            <div className="h-3 bg-gym-border rounded w-20" />
          </div>
        ))}
      </div>
    );
  }

  const statCards = [
    {
      label: 'Total Workouts',
      value: stats.totalWorkouts,
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-4 h-4">
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      color: '#3b82f6',
    },
    {
      label: 'Current Streak',
      value: `${stats.currentStreak}d`,
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-4 h-4">
          <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 18.657A8 8 0 016.343 7.343S7 9 9 10c0-2 .5-5 2.986-7C14 5 16.09 5.777 17.656 7.343A7.975 7.975 0 0120 13a7.975 7.975 0 01-2.343 5.657z" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M9.879 16.121A3 3 0 1012.015 11L11 14H9c0 .768.293 1.536.879 2.121z" />
        </svg>
      ),
      color: '#f97316',
      highlight: stats.currentStreak > 0,
    },
    {
      label: 'Best Streak',
      value: `${stats.bestStreak}d`,
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-4 h-4">
          <path strokeLinecap="round" strokeLinejoin="round" d="M5 3l14 9-14 9V3z" />
        </svg>
      ),
      color: '#a855f7',
    },
    {
      label: 'This Week',
      value: `${stats.thisWeekCompleted}/6`,
      subLabel: `${stats.weeklyCompletionPct}%`,
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-4 h-4">
          <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
          <line x1="16" y1="2" x2="16" y2="6" />
          <line x1="8" y1="2" x2="8" y2="6" />
          <line x1="3" y1="10" x2="21" y2="10" />
        </svg>
      ),
      color: '#22c55e',
      progress: stats.weeklyCompletionPct,
    },
  ];

  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
      {statCards.map((s, i) => (
        <div
          key={i}
          className={`card p-4 flex flex-col gap-3 ${s.highlight ? 'border-orange-500/30 bg-orange-500/5' : ''}`}
        >
          <div className="flex items-center justify-between">
            <div
              className="w-7 h-7 rounded-lg flex items-center justify-center"
              style={{ backgroundColor: `${s.color}20`, color: s.color }}
            >
              {s.icon}
            </div>
            {s.progress !== undefined && (
              <ProgressRing percent={s.progress} size={36} strokeWidth={3.5} color={s.color}>
                <span className="text-[8px] font-bold" style={{ color: s.color }}>
                  {s.progress}%
                </span>
              </ProgressRing>
            )}
          </div>
          <div>
            <div className="text-2xl font-black text-white leading-none">{s.value}</div>
            <div className="text-xs text-gym-muted mt-1">{s.label}</div>
          </div>
        </div>
      ))}
    </div>
  );
}
