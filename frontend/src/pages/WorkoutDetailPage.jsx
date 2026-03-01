import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { format, parseISO, isToday, isPast, isFuture } from 'date-fns';
import axios from 'axios';
import WorkoutCard from '../components/WorkoutCard';

export default function WorkoutDetailPage() {
  const { date } = useParams();
  const navigate = useNavigate();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    async function load() {
      try {
        const res = await axios.get(`/api/workouts/date/${date}`);
        setData(res.data);
      } catch (err) {
        setError(err.response?.data?.error || 'Failed to load workout');
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [date]);

  const parsedDate = (() => {
    try { return parseISO(date); } catch { return new Date(); }
  })();

  const dateLabel = isToday(parsedDate)
    ? 'Today'
    : format(parsedDate, 'EEEE, MMMM d, yyyy');

  const isPastDate = isPast(parsedDate) && !isToday(parsedDate);
  const isFutureDate = isFuture(parsedDate);

  return (
    <div className="space-y-4 pb-20 sm:pb-0">
      {/* Back + date header */}
      <div className="flex items-center gap-3">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-1.5 text-gym-muted hover:text-gym-text transition-colors text-sm"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-4 h-4">
            <polyline points="15 18 9 12 15 6" />
          </svg>
          Back
        </button>
        <div className="h-4 w-px bg-gym-border" />
        <div className="flex items-center gap-2">
          <h1 className="font-bold text-white">{dateLabel}</h1>
          {isPastDate && (
            <span className="text-xs bg-gym-surface text-gym-muted px-2 py-0.5 rounded-full border border-gym-border">
              Past
            </span>
          )}
          {isFutureDate && (
            <span className="text-xs bg-gym-blue/10 text-gym-blue-bright px-2 py-0.5 rounded-full border border-gym-blue/20">
              Upcoming
            </span>
          )}
          {isToday(parsedDate) && (
            <span className="text-xs bg-gym-green/10 text-gym-green px-2 py-0.5 rounded-full border border-gym-green/20">
              Today
            </span>
          )}
        </div>
      </div>

      {loading && (
        <div className="card p-5 animate-pulse">
          <div className="h-5 bg-gym-border rounded w-32 mb-2" />
          <div className="h-7 bg-gym-border rounded w-64" />
        </div>
      )}

      {error && (
        <div className="card p-5 text-center">
          <p className="text-red-400 text-sm">{error}</p>
        </div>
      )}

      {data && (
        <WorkoutCard
          workoutDay={data.workoutDay}
          progress={data.progress}
          date={date}
        />
      )}
    </div>
  );
}
