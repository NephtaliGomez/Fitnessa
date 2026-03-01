import React, { useState } from 'react';

const MUSCLE_COLORS = {
  Chest: 'bg-blue-500/20 text-blue-300 border-blue-500/30',
  Shoulders: 'bg-sky-500/20 text-sky-300 border-sky-500/30',
  Triceps: 'bg-indigo-500/20 text-indigo-300 border-indigo-500/30',
  Back: 'bg-purple-500/20 text-purple-300 border-purple-500/30',
  Biceps: 'bg-violet-500/20 text-violet-300 border-violet-500/30',
  'Rear Delts': 'bg-fuchsia-500/20 text-fuchsia-300 border-fuchsia-500/30',
  Quads: 'bg-green-500/20 text-green-300 border-green-500/30',
  Hamstrings: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30',
  Calves: 'bg-teal-500/20 text-teal-300 border-teal-500/30',
  Glutes: 'bg-lime-500/20 text-lime-300 border-lime-500/30',
};

function getMuscleColor(group) {
  return MUSCLE_COLORS[group] || 'bg-gym-surface text-gym-muted border-gym-border';
}

export default function ExerciseItem({ exercise, index, done, onToggleDone }) {
  const [expanded, setExpanded] = useState(false);
  const [showVideo, setShowVideo] = useState(false);

  const instructions = exercise.instructions
    ? exercise.instructions.split('\n').filter(Boolean)
    : [];

  return (
    <div
      className={`card overflow-hidden transition-all duration-300 ${
        done ? 'border-gym-green/40 bg-gym-green/5' : ''
      }`}
    >
      {/* Main row */}
      <div className="p-4">
        <div className="flex items-start gap-3">
          {/* Done toggle */}
          <button
            onClick={onToggleDone}
            className={`mt-0.5 flex-shrink-0 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all duration-300 ${
              done
                ? 'bg-gym-green border-gym-green scale-110'
                : 'border-gym-border hover:border-gym-green/60'
            }`}
          >
            {done && (
              <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth={3} className="w-3.5 h-3.5">
                <polyline points="20 6 9 17 4 12" />
              </svg>
            )}
          </button>

          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-xs text-gym-muted font-mono">#{index + 1}</span>
                <h3 className={`font-semibold text-sm sm:text-base ${done ? 'line-through text-gym-muted' : 'text-white'}`}>
                  {exercise.name}
                </h3>
                <span className={`muscle-chip border text-[10px] ${getMuscleColor(exercise.muscleGroup)}`}>
                  {exercise.muscleGroup}
                </span>
              </div>
            </div>

            {/* Stats row */}
            <div className="flex items-center gap-3 mt-2 flex-wrap">
              <div className="flex items-center gap-1.5 text-xs">
                <span className="text-gym-muted">Sets</span>
                <span className="font-bold text-gym-blue-bright bg-gym-blue/10 px-1.5 py-0.5 rounded">{exercise.sets}</span>
              </div>
              <div className="flex items-center gap-1.5 text-xs">
                <span className="text-gym-muted">Reps</span>
                <span className="font-bold text-gym-blue-bright bg-gym-blue/10 px-1.5 py-0.5 rounded">{exercise.reps}</span>
              </div>
              <div className="flex items-center gap-1.5 text-xs">
                <span className="text-gym-muted">Rest</span>
                <span className="font-bold text-gym-muted/80 bg-gym-surface px-1.5 py-0.5 rounded">
                  {exercise.restSeconds >= 60
                    ? `${Math.floor(exercise.restSeconds / 60)}m${exercise.restSeconds % 60 > 0 ? `${exercise.restSeconds % 60}s` : ''}`
                    : `${exercise.restSeconds}s`}
                </span>
              </div>
            </div>
          </div>

          {/* Expand toggle */}
          <button
            onClick={() => setExpanded(!expanded)}
            className="flex-shrink-0 w-7 h-7 rounded-lg bg-gym-surface hover:bg-gym-border flex items-center justify-center transition-colors"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              className={`w-4 h-4 text-gym-muted transition-transform duration-200 ${expanded ? 'rotate-180' : ''}`}
            >
              <polyline points="6 9 12 15 18 9" />
            </svg>
          </button>
        </div>
      </div>

      {/* Expanded content */}
      {expanded && (
        <div className="border-t border-gym-border animate-fade-in">
          {/* Exercise image */}
          {exercise.imageUrl && (
            <div className="relative overflow-hidden">
              <img
                src={exercise.imageUrl}
                alt={exercise.name}
                className="w-full h-44 object-cover"
                loading="lazy"
                onError={(e) => {
                  e.target.style.display = 'none';
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-gym-card/80 to-transparent" />
              <div className="absolute bottom-3 left-4 text-white font-semibold text-sm">
                {exercise.name}
              </div>
            </div>
          )}

          <div className="p-4 space-y-4">
            {/* Instructions */}
            {instructions.length > 0 && (
              <div>
                <h4 className="text-xs font-semibold text-gym-muted uppercase tracking-wider mb-2.5">
                  Instructions
                </h4>
                <ol className="space-y-1.5">
                  {instructions.map((step, i) => (
                    <li key={i} className="flex gap-2.5 text-sm text-gym-text/90">
                      <span className="flex-shrink-0 w-5 h-5 rounded-full bg-gym-blue/20 text-gym-blue-bright text-xs font-bold flex items-center justify-center mt-0.5">
                        {i + 1}
                      </span>
                      <span className="leading-relaxed">{step.replace(/^\d+\.\s*/, '')}</span>
                    </li>
                  ))}
                </ol>
              </div>
            )}

            {/* Video */}
            {exercise.videoUrl && (
              <div>
                <div className="flex items-center justify-between mb-2">
                  <h4 className="text-xs font-semibold text-gym-muted uppercase tracking-wider">
                    Tutorial Video
                  </h4>
                  <button
                    onClick={() => setShowVideo(!showVideo)}
                    className="text-xs text-gym-blue-bright hover:text-white transition-colors flex items-center gap-1"
                  >
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-3.5 h-3.5">
                      <polygon points="5 3 19 12 5 21 5 3" />
                    </svg>
                    {showVideo ? 'Hide video' : 'Watch tutorial'}
                  </button>
                </div>
                {showVideo && (
                  <div className="video-container rounded-lg overflow-hidden border border-gym-border">
                    <iframe
                      src={exercise.videoUrl}
                      title={`${exercise.name} tutorial`}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    />
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
