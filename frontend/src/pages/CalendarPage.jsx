import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { format, startOfMonth, endOfMonth, startOfWeek, addDays, isSameMonth, isToday, isSameDay, getYear, getMonth } from 'date-fns';
import axios from 'axios';

const MONTH_NAMES = ['January','February','March','April','May','June','July','August','September','October','November','December'];
const DAY_NAMES = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];

function getWorkoutType(name) {
  if (!name) return null;
  if (name.includes('Push')) return 'Push';
  if (name.includes('Pull')) return 'Pull';
  if (name.includes('Legs') || name.includes('Leg')) return 'Legs';
  if (name.includes('Rest')) return 'Rest';
  return null;
}

const TYPE_STYLES = {
  Push:  { dot: 'bg-blue-400',   bg: 'bg-blue-500/10',   border: 'border-blue-500/20',   text: 'text-blue-300'   },
  Pull:  { dot: 'bg-purple-400', bg: 'bg-purple-500/10', border: 'border-purple-500/20', text: 'text-purple-300' },
  Legs:  { dot: 'bg-green-400',  bg: 'bg-green-500/10',  border: 'border-green-500/20',  text: 'text-green-300'  },
  Rest:  { dot: 'bg-gray-500',   bg: 'bg-gray-500/5',    border: 'border-gray-600/20',   text: 'text-gray-500'   },
};

function CalendarDay({ day, calendarData, onClick, currentMonth }) {
  const dateStr = format(day, 'yyyy-MM-dd');
  const inMonth = isSameMonth(day, currentMonth);
  const today = isToday(day);
  const dayData = calendarData[dateStr];
  const workoutDay = dayData?.workoutDay;
  const prog = dayData?.progress;
  const isRest = workoutDay?.muscleGroups === 'Rest' || workoutDay?.name?.includes('Rest');
  const workoutType = workoutDay ? getWorkoutType(workoutDay.name) : null;
  const typeStyle = workoutType ? TYPE_STYLES[workoutType] : null;

  return (
    <div
      onClick={() => inMonth && !isRest && onClick(dateStr)}
      className={`relative rounded-lg p-1.5 sm:p-2 min-h-[52px] sm:min-h-[64px] transition-all duration-150 select-none
        ${inMonth ? 'cursor-pointer' : 'opacity-20 cursor-default'}
        ${today ? 'ring-2 ring-gym-blue ring-offset-1 ring-offset-gym-bg' : ''}
        ${inMonth && !isRest && typeStyle ? `${typeStyle.bg} ${typeStyle.border} border` : ''}
        ${inMonth && isRest ? 'bg-gym-surface/20 border border-gym-border/30' : ''}
        ${!inMonth ? 'bg-transparent' : ''}
        ${prog?.completed ? 'ring-1 ring-gym-green/50' : ''}
        hover:scale-[1.03] active:scale-[0.97]
      `}
    >
      {/* Day number */}
      <div className={`text-xs sm:text-sm font-bold leading-none ${
        today ? 'text-gym-blue-bright' :
        inMonth ? 'text-white' : 'text-gym-muted/30'
      }`}>
        {format(day, 'd')}
      </div>

      {/* Workout type label */}
      {inMonth && workoutType && workoutType !== 'Rest' && (
        <div className={`mt-1 text-[9px] sm:text-[10px] font-semibold uppercase tracking-wide hidden sm:block ${typeStyle?.text}`}>
          {workoutType}
        </div>
      )}

      {/* Mobile dot indicator */}
      {inMonth && workoutType && workoutType !== 'Rest' && (
        <div className={`mt-1 w-1.5 h-1.5 rounded-full sm:hidden ${typeStyle?.dot}`} />
      )}

      {/* Completed indicator */}
      {prog?.completed && (
        <div className="absolute bottom-1.5 right-1.5 w-4 h-4 bg-gym-green rounded-full flex items-center justify-center">
          <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth={3} className="w-2.5 h-2.5">
            <polyline points="20 6 9 17 4 12" />
          </svg>
        </div>
      )}

      {/* Today dot */}
      {today && (
        <div className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full bg-gym-blue" />
      )}
    </div>
  );
}

function MonthGrid({ year, month, calendarData, onDayClick }) {
  const monthDate = new Date(year, month, 1);
  const monthStart = startOfMonth(monthDate);
  const monthEnd = endOfMonth(monthDate);
  const gridStart = startOfWeek(monthStart);

  const days = [];
  let current = gridStart;
  while (current <= monthEnd || days.length % 7 !== 0) {
    days.push(new Date(current));
    current = addDays(current, 1);
    if (days.length > 42) break;
  }

  return (
    <div>
      <div className="grid grid-cols-7 gap-0.5 mb-1">
        {DAY_NAMES.map((d) => (
          <div key={d} className="text-center text-[10px] font-semibold text-gym-muted uppercase py-1">
            {d}
          </div>
        ))}
      </div>
      <div className="grid grid-cols-7 gap-0.5">
        {days.map((day, i) => (
          <CalendarDay
            key={i}
            day={day}
            calendarData={calendarData}
            onClick={onDayClick}
            currentMonth={monthDate}
          />
        ))}
      </div>
    </div>
  );
}

export default function CalendarPage() {
  const navigate = useNavigate();
  const now = new Date();
  const [viewYear, setViewYear] = useState(now.getFullYear());
  const [focusMonth, setFocusMonth] = useState(now.getMonth()); // for scrolling
  const [calendarData, setCalendarData] = useState({});
  const [loadingMonths, setLoadingMonths] = useState(new Set());
  const [expandedMonth, setExpandedMonth] = useState(now.getMonth());

  // Load data for all 12 months of the year
  useEffect(() => {
    async function loadYear() {
      const promises = MONTH_NAMES.map(async (_, monthIdx) => {
        const key = `${viewYear}-${monthIdx}`;
        if (loadingMonths.has(key)) return;
        setLoadingMonths((prev) => new Set([...prev, key]));
        try {
          const res = await axios.get(`/api/workouts/calendar/${viewYear}/${monthIdx + 1}`);
          const monthMap = {};
          res.data.forEach((d) => { monthMap[d.date] = d; });
          setCalendarData((prev) => ({ ...prev, ...monthMap }));
        } catch (err) {
          console.error(`Failed to load ${MONTH_NAMES[monthIdx]} ${viewYear}:`, err);
        }
      });
      await Promise.all(promises);
    }
    loadYear();
  }, [viewYear]);

  function handleDayClick(dateStr) {
    navigate(`/workout/${dateStr}`);
  }

  // Summary stats for the year
  const totalCompleted = Object.values(calendarData).filter(
    (d) => d.progress?.completed && new Date(d.date).getFullYear() === viewYear
  ).length;

  const totalWorkoutDays = Object.values(calendarData).filter(
    (d) =>
      d.workoutDay &&
      d.workoutDay.muscleGroups !== 'Rest' &&
      !d.workoutDay.name?.includes('Rest') &&
      new Date(d.date).getFullYear() === viewYear &&
      new Date(d.date) <= now
  ).length;

  const yearPct = totalWorkoutDays > 0 ? Math.round((totalCompleted / totalWorkoutDays) * 100) : 0;

  return (
    <div className="space-y-6 pb-20 sm:pb-0">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-black text-white">Workout Calendar</h1>
          <p className="text-gym-muted text-sm mt-0.5">Your full year at a glance</p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setViewYear((y) => y - 1)}
            className="w-8 h-8 rounded-lg bg-gym-surface hover:bg-gym-border flex items-center justify-center transition-colors"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-4 h-4 text-gym-muted">
              <polyline points="15 18 9 12 15 6" />
            </svg>
          </button>
          <span className="font-bold text-white text-lg w-14 text-center">{viewYear}</span>
          <button
            onClick={() => setViewYear((y) => y + 1)}
            className="w-8 h-8 rounded-lg bg-gym-surface hover:bg-gym-border flex items-center justify-center transition-colors"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-4 h-4 text-gym-muted">
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </button>
        </div>
      </div>

      {/* Year summary */}
      <div className="card p-4 flex items-center justify-between gap-4">
        <div className="flex gap-4 sm:gap-6">
          <div>
            <div className="text-2xl font-black text-white">{totalCompleted}</div>
            <div className="text-xs text-gym-muted">Completed</div>
          </div>
          <div>
            <div className="text-2xl font-black text-white">{totalWorkoutDays}</div>
            <div className="text-xs text-gym-muted">Total days</div>
          </div>
          <div>
            <div className="text-2xl font-black text-gym-blue-bright">{yearPct}%</div>
            <div className="text-xs text-gym-muted">Year rate</div>
          </div>
        </div>
        {/* Year progress bar */}
        <div className="flex-1 max-w-xs hidden sm:block">
          <div className="text-xs text-gym-muted mb-1 text-right">{viewYear} completion</div>
          <div className="h-2 bg-gym-border rounded-full overflow-hidden">
            <div
              className="h-full rounded-full transition-all duration-700"
              style={{
                width: `${yearPct}%`,
                background: 'linear-gradient(90deg, #3b82f6, #22c55e)',
              }}
            />
          </div>
        </div>
      </div>

      {/* Legend */}
      <div className="flex flex-wrap gap-3 text-xs">
        {Object.entries(TYPE_STYLES).map(([type, style]) => (
          <div key={type} className="flex items-center gap-1.5">
            <div className={`w-2.5 h-2.5 rounded-full ${style.dot}`} />
            <span className="text-gym-muted">{type}</span>
          </div>
        ))}
        <div className="flex items-center gap-1.5">
          <div className="w-4 h-4 rounded-full bg-gym-green flex items-center justify-center">
            <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth={3} className="w-2.5 h-2.5">
              <polyline points="20 6 9 17 4 12" />
            </svg>
          </div>
          <span className="text-gym-muted">Done</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-4 h-4 rounded border-2 border-gym-blue rounded-sm" />
          <span className="text-gym-muted">Today</span>
        </div>
      </div>

      {/* Month quick-nav */}
      <div className="flex gap-1.5 overflow-x-auto pb-1 no-scrollbar">
        {MONTH_NAMES.map((name, i) => {
          const isCurrentMonth = i === now.getMonth() && viewYear === now.getFullYear();
          return (
            <button
              key={name}
              onClick={() => {
                setExpandedMonth(expandedMonth === i ? -1 : i);
                // scroll to month
                document.getElementById(`month-${i}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
              }}
              className={`flex-shrink-0 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                isCurrentMonth
                  ? 'bg-gym-blue text-white'
                  : 'bg-gym-surface text-gym-muted hover:text-gym-text hover:bg-gym-border'
              }`}
            >
              {name.slice(0, 3)}
            </button>
          );
        })}
      </div>

      {/* All 12 months */}
      <div className="space-y-6">
        {MONTH_NAMES.map((monthName, monthIdx) => {
          const isCurrentMonth = monthIdx === now.getMonth() && viewYear === now.getFullYear();
          // Count completions for this month
          const monthCompleted = Object.values(calendarData).filter((d) => {
            const date = new Date(d.date);
            return date.getFullYear() === viewYear &&
              date.getMonth() === monthIdx &&
              d.progress?.completed;
          }).length;

          return (
            <div key={monthName} id={`month-${monthIdx}`} className="card overflow-hidden">
              <div
                className="flex items-center justify-between p-4 cursor-pointer"
                onClick={() => setExpandedMonth(expandedMonth === monthIdx ? -1 : monthIdx)}
              >
                <div className="flex items-center gap-3">
                  <h3 className={`font-bold text-base ${isCurrentMonth ? 'text-gym-blue-bright' : 'text-white'}`}>
                    {monthName}
                  </h3>
                  {isCurrentMonth && (
                    <span className="text-[10px] bg-gym-blue/20 text-gym-blue-bright px-2 py-0.5 rounded-full font-semibold">
                      Current
                    </span>
                  )}
                </div>
                <div className="flex items-center gap-3">
                  {monthCompleted > 0 && (
                    <span className="text-xs text-gym-green font-semibold">
                      {monthCompleted} done
                    </span>
                  )}
                  <svg
                    viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}
                    className={`w-4 h-4 text-gym-muted transition-transform duration-200 ${expandedMonth === monthIdx ? 'rotate-180' : ''}`}
                  >
                    <polyline points="6 9 12 15 18 9" />
                  </svg>
                </div>
              </div>

              {(expandedMonth === monthIdx || isCurrentMonth) && (
                <div className="px-4 pb-4 border-t border-gym-border animate-fade-in">
                  <div className="pt-3">
                    <MonthGrid
                      year={viewYear}
                      month={monthIdx}
                      calendarData={calendarData}
                      onDayClick={handleDayClick}
                    />
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
