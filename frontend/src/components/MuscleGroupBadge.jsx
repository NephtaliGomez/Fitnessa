import React from 'react';

const GROUP_COLORS = {
  Chest: 'bg-blue-500/15 text-blue-300 border-blue-500/25',
  Shoulders: 'bg-sky-500/15 text-sky-300 border-sky-500/25',
  Triceps: 'bg-indigo-500/15 text-indigo-300 border-indigo-500/25',
  Back: 'bg-purple-500/15 text-purple-300 border-purple-500/25',
  Biceps: 'bg-violet-500/15 text-violet-300 border-violet-500/25',
  'Rear Delts': 'bg-fuchsia-500/15 text-fuchsia-300 border-fuchsia-500/25',
  Quads: 'bg-green-500/15 text-green-300 border-green-500/25',
  Hamstrings: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/25',
  Calves: 'bg-teal-500/15 text-teal-300 border-teal-500/25',
  Glutes: 'bg-lime-500/15 text-lime-300 border-lime-500/25',
  Rest: 'bg-gym-surface/50 text-gym-muted border-gym-border',
};

export const WORKOUT_TYPE_COLORS = {
  Push: { bg: 'bg-blue-500/10', border: 'border-blue-500/20', text: 'text-blue-300', dot: 'bg-blue-400' },
  Pull: { bg: 'bg-purple-500/10', border: 'border-purple-500/20', text: 'text-purple-300', dot: 'bg-purple-400' },
  Legs: { bg: 'bg-green-500/10', border: 'border-green-500/20', text: 'text-green-300', dot: 'bg-green-400' },
  Rest: { bg: 'bg-gym-surface/30', border: 'border-gym-border', text: 'text-gym-muted', dot: 'bg-gym-muted' },
};

export function getWorkoutType(name) {
  if (!name) return 'Rest';
  if (name.includes('Push')) return 'Push';
  if (name.includes('Pull')) return 'Pull';
  if (name.includes('Legs') || name.includes('Leg')) return 'Legs';
  if (name.includes('Rest')) return 'Rest';
  return 'Push';
}

export default function MuscleGroupBadge({ group }) {
  const cls = GROUP_COLORS[group] || 'bg-gym-surface text-gym-muted border-gym-border';
  return (
    <span className={`inline-flex items-center text-[11px] font-medium px-2 py-0.5 rounded-full border ${cls}`}>
      {group}
    </span>
  );
}
