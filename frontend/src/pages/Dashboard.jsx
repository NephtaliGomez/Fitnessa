import React, { useEffect, useState } from 'react';
import { format, isToday } from 'date-fns';
import axios from 'axios';
import { useAuth } from '../contexts/AuthContext';
import StatsBar from '../components/StatsBar';
import WorkoutCard from '../components/WorkoutCard';

export default function Dashboard() {
  const { user } = useAuth();
  const [todayData, setTodayData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [refreshStats, setRefreshStats] = useState(0);

  const today = new Date();
  const dateStr = format(today, 'yyyy-MM-dd');

  useEffect(() => {
    async function load() {
      try {
        const res = await axios.get('/api/workouts/today');
        setTodayData(res.data);
      } catch (err) {
        console.error('Failed to load today workout:', err);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  function handleComplete() {
    setRefreshStats((n) => n + 1);
    // Refresh workout data
    axios.get('/api/workouts/today').then((r) => setTodayData(r.data)).catch(() => {});
  }

  const greeting = (() => {
    const h = today.getHours();
    if (h < 12) return 'Good morning';
    if (h < 17) return 'Good afternoon';
    return 'Good evening';
  })();

  const displayName = user?.name || user?.email?.split('@')[0] || 'Athlete';

  return (
    <div className="space-y-6 pb-20 sm:pb-0">
      {/* Greeting */}
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-gym-muted text-sm">{greeting},</p>
          <h1 className="text-2xl sm:text-3xl font-black text-white leading-tight">
            {displayName} 👋
          </h1>
          <p className="text-gym-muted text-sm mt-1">
            {format(today, 'EEEE, MMMM d')}
          </p>
        </div>
        <div className="text-right">
          <div className="text-xs text-gym-muted">Today's Date</div>
          <div className="text-2xl font-black text-gym-blue-bright glow-text-blue">
            {format(today, 'd')}
          </div>
          <div className="text-xs text-gym-muted uppercase tracking-wide">
            {format(today, 'MMM')}
          </div>
        </div>
      </div>

      {/* Stats */}
      <div>
        <h2 className="text-xs font-semibold text-gym-muted uppercase tracking-wider mb-3">
          Your Progress
        </h2>
        <StatsBar key={refreshStats} />
      </div>

      {/* Today's Workout */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-xs font-semibold text-gym-muted uppercase tracking-wider">
            Today's Workout
          </h2>
          <div className="flex items-center gap-1.5 text-xs text-gym-blue-bright">
            <div className="w-1.5 h-1.5 rounded-full bg-gym-blue animate-pulse" />
            Live
          </div>
        </div>

        {loading ? (
          <div className="space-y-3">
            <div className="card p-5 animate-pulse">
              <div className="h-5 bg-gym-border rounded w-32 mb-2" />
              <div className="h-7 bg-gym-border rounded w-64 mb-3" />
              <div className="flex gap-2">
                {[...Array(3)].map((_, i) => (
                  <div key={i} className="h-5 bg-gym-border rounded-full w-16" />
                ))}
              </div>
            </div>
            {[...Array(3)].map((_, i) => (
              <div key={i} className="card p-4 animate-pulse">
                <div className="h-4 bg-gym-border rounded w-48" />
              </div>
            ))}
          </div>
        ) : todayData ? (
          <WorkoutCard
            workoutDay={todayData.workoutDay}
            progress={todayData.progress}
            date={dateStr}
            onComplete={handleComplete}
          />
        ) : (
          <div className="card p-6 text-center">
            <p className="text-gym-muted">Could not load today's workout. Please refresh.</p>
          </div>
        )}
      </div>
    </div>
  );
}
