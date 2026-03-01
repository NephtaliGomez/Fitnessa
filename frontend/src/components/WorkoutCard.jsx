import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import ExerciseItem from './ExerciseItem';
import MuscleGroupBadge, { getWorkoutType, WORKOUT_TYPE_COLORS } from './MuscleGroupBadge';

export default function WorkoutCard({ workoutDay, progress, date, onComplete, compact = false }) {
  const navigate = useNavigate();
  const [doneExercises, setDoneExercises] = useState(new Set());
  const [completing, setCompleting] = useState(false);
  const [notes, setNotes] = useState(progress?.notes || '');
  const [showNotes, setShowNotes] = useState(false);
  const [completed, setCompleted] = useState(progress?.completed || false);

  if (!workoutDay) return null;

  const isRest = workoutDay.muscleGroups === 'Rest' || workoutDay.name.includes('Rest');
  const workoutType = getWorkoutType(workoutDay.name);
  const typeColors = WORKOUT_TYPE_COLORS[workoutType] || WORKOUT_TYPE_COLORS.Rest;
  const muscleGroups = workoutDay.muscleGroups?.split(',').filter(Boolean) || [];

  function toggleExercise(id) {
    setDoneExercises((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  async function handleMarkComplete() {
    if (completing) return;
    setCompleting(true);
    try {
      await axios.post('/api/progress/complete', {
        date,
        workoutDayId: workoutDay.id,
        notes: notes || null,
      });
      setCompleted(true);
      if (onComplete) onComplete();
    } catch (err) {
      console.error('Failed to mark complete:', err);
    } finally {
      setCompleting(false);
    }
  }

  async function handleUncomplete() {
    try {
      await axios.post('/api/progress/uncomplete', { date });
      setCompleted(false);
    } catch (err) {
      console.error('Failed to uncomplete:', err);
    }
  }

  async function saveNotes() {
    try {
      await axios.patch('/api/progress/notes', { date, notes });
    } catch {}
  }

  if (isRest) {
    return (
      <div className="card p-8 text-center">
        <div className="text-5xl mb-4">😴</div>
        <h2 className="text-xl font-bold text-white mb-2">Rest Day</h2>
        <p className="text-gym-muted text-sm">
          Recovery is just as important as training. Rest, eat well, and come back stronger tomorrow.
        </p>
        <div className="mt-6 grid grid-cols-3 gap-3 max-w-xs mx-auto">
          {['Hydrate', 'Sleep 8h', 'Stretch'].map((tip) => (
            <div key={tip} className="bg-gym-surface rounded-lg p-2.5 text-xs text-gym-muted font-medium">
              {tip}
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (compact) {
    return (
      <div
        className={`card p-4 cursor-pointer hover:border-gym-blue/40 transition-all duration-200 ${typeColors.bg} ${typeColors.border}`}
        onClick={() => navigate(`/workout/${date}`)}
      >
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 flex-1 min-w-0">
            <div className={`w-2 h-8 rounded-full ${typeColors.dot}`} />
            <div className="min-w-0">
              <p className={`text-xs font-semibold uppercase tracking-wider ${typeColors.text} mb-0.5`}>
                {workoutType} Day
              </p>
              <p className="font-semibold text-white text-sm truncate">{workoutDay.name}</p>
            </div>
          </div>
          {completed ? (
            <div className="flex items-center gap-1.5 text-gym-green text-xs font-medium">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} className="w-4 h-4">
                <polyline points="20 6 9 17 4 12" />
              </svg>
              Done
            </div>
          ) : (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-4 h-4 text-gym-muted">
              <polyline points="9 18 15 12 9 6" />
            </svg>
          )}
        </div>
      </div>
    );
  }

  const exercises = workoutDay.exercises || [];
  const doneCount = doneExercises.size;
  const totalExercises = exercises.length;
  const progressPct = totalExercises > 0 ? Math.round((doneCount / totalExercises) * 100) : 0;

  return (
    <div className="space-y-4">
      {/* Header card */}
      <div className={`card p-5 border ${typeColors.border} ${typeColors.bg}`}>
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              <div className={`w-2.5 h-2.5 rounded-full ${typeColors.dot}`} />
              <span className={`text-xs font-bold uppercase tracking-wider ${typeColors.text}`}>
                {workoutType} Day
              </span>
              {completed && (
                <span className="flex items-center gap-1 text-xs text-gym-green font-medium ml-1">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={3} className="w-3.5 h-3.5">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  Completed
                </span>
              )}
            </div>
            <h2 className="text-xl font-black text-white leading-tight">{workoutDay.name}</h2>

            {/* Muscle group badges */}
            <div className="flex flex-wrap gap-1.5 mt-2.5">
              {muscleGroups.map((g) => (
                <MuscleGroupBadge key={g} group={g} />
              ))}
            </div>

            {/* Meta */}
            <div className="flex items-center gap-4 mt-3 text-xs text-gym-muted">
              <span className="flex items-center gap-1">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-3.5 h-3.5">
                  <circle cx="12" cy="12" r="10" />
                  <polyline points="12 6 12 12 16 14" />
                </svg>
                ~{workoutDay.estimatedMins} min
              </span>
              <span className="flex items-center gap-1">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-3.5 h-3.5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
                {workoutDay.difficulty}
              </span>
              <span className="flex items-center gap-1">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-3.5 h-3.5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                </svg>
                {totalExercises} exercises
              </span>
            </div>
          </div>
        </div>

        {/* Progress bar */}
        {totalExercises > 0 && (
          <div className="mt-4">
            <div className="flex items-center justify-between text-xs mb-1.5">
              <span className="text-gym-muted">Progress</span>
              <span className={`font-bold ${progressPct === 100 ? 'text-gym-green' : 'text-gym-blue-bright'}`}>
                {doneCount}/{totalExercises}
              </span>
            </div>
            <div className="h-1.5 bg-gym-border rounded-full overflow-hidden">
              <div
                className="h-full rounded-full transition-all duration-500"
                style={{
                  width: `${progressPct}%`,
                  background: progressPct === 100
                    ? 'linear-gradient(90deg, #22c55e, #4ade80)'
                    : 'linear-gradient(90deg, #3b82f6, #60a5fa)',
                }}
              />
            </div>
          </div>
        )}
      </div>

      {/* Exercise list */}
      <div className="space-y-2">
        {exercises.map((exercise, i) => (
          <ExerciseItem
            key={exercise.id}
            exercise={exercise}
            index={i}
            done={doneExercises.has(exercise.id)}
            onToggleDone={() => toggleExercise(exercise.id)}
          />
        ))}
      </div>

      {/* Notes */}
      <div className="card p-4">
        <button
          onClick={() => setShowNotes(!showNotes)}
          className="flex items-center gap-2 text-sm text-gym-muted hover:text-gym-text transition-colors w-full"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-4 h-4">
            <path strokeLinecap="round" strokeLinejoin="round" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
          </svg>
          {notes ? 'View/edit notes' : 'Add workout notes'}
          <svg
            viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}
            className={`w-3.5 h-3.5 ml-auto transition-transform ${showNotes ? 'rotate-180' : ''}`}
          >
            <polyline points="6 9 12 15 18 9" />
          </svg>
        </button>
        {showNotes && (
          <div className="mt-3 animate-fade-in">
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              onBlur={saveNotes}
              placeholder="How did this workout feel? Any PRs today?"
              rows={3}
              className="input-field text-sm resize-none"
            />
          </div>
        )}
      </div>

      {/* Complete button */}
      {!completed ? (
        <button
          onClick={handleMarkComplete}
          disabled={completing}
          className="w-full py-4 rounded-xl font-bold text-base flex items-center justify-center gap-2 transition-all duration-200
            bg-gym-green hover:bg-green-500 text-white active:scale-98 glow-green"
        >
          {completing ? (
            <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
          ) : (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} className="w-5 h-5">
              <polyline points="20 6 9 17 4 12" />
            </svg>
          )}
          {completing ? 'Marking complete...' : 'Mark Workout Complete'}
        </button>
      ) : (
        <div className="space-y-2">
          <div className="w-full py-4 rounded-xl font-bold text-base flex items-center justify-center gap-2 bg-gym-green/10 border border-gym-green/30 text-gym-green">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} className="w-5 h-5">
              <polyline points="20 6 9 17 4 12" />
            </svg>
            Workout Completed! 🎉
          </div>
          <button
            onClick={handleUncomplete}
            className="w-full py-2 text-xs text-gym-muted hover:text-gym-text transition-colors"
          >
            Undo completion
          </button>
        </div>
      )}
    </div>
  );
}
