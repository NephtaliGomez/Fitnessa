/**
 * Given a user's plan start date and a target date,
 * returns which workout day (1-7) falls on the target date.
 * Day 7 = Rest. Days 1-6 = PPL workouts.
 * Monday = Day 1, Tuesday = Day 2, ..., Saturday = Day 6, Sunday = Day 7 (rest)
 */
function getWorkoutDayForDate(startDate, targetDate) {
  const start = new Date(startDate);
  start.setHours(0, 0, 0, 0);
  const target = new Date(targetDate);
  target.setHours(0, 0, 0, 0);

  const diffMs = target.getTime() - start.getTime();
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

  // Cycle repeats every 7 days (6 workout + 1 rest)
  const cycleDay = ((diffDays % 7) + 7) % 7; // 0-6
  return cycleDay + 1; // 1-7, where 7 is rest
}

/**
 * Returns the workout day number for a given calendar date
 * based on day of week: Mon=1, Tue=2, Wed=3, Thu=4, Fri=5, Sat=6, Sun=7(rest)
 */
function getWorkoutDayByDayOfWeek(date) {
  const d = new Date(date);
  const dayOfWeek = d.getDay(); // 0=Sun, 1=Mon, 2=Tue, ..., 6=Sat
  if (dayOfWeek === 0) return 7; // Sunday = rest
  return dayOfWeek; // Mon=1...Sat=6
}

module.exports = { getWorkoutDayForDate, getWorkoutDayByDayOfWeek };
