const express = require('express');
const { PrismaClient } = require('@prisma/client');
const { authenticateToken } = require('../middleware/auth');

const router = express.Router();
const prisma = new PrismaClient();

// Mark workout as complete (or update completion status)
router.post('/complete', authenticateToken, async (req, res) => {
  try {
    const { date, workoutDayId, notes } = req.body;
    const userId = req.user.userId;

    const targetDate = new Date(date);
    targetDate.setHours(0, 0, 0, 0);

    const progress = await prisma.userProgress.upsert({
      where: {
        userId_date: { userId, date: targetDate },
      },
      update: {
        completed: true,
        completedAt: new Date(),
        notes: notes || undefined,
        workoutDayId,
      },
      create: {
        userId,
        date: targetDate,
        workoutDayId,
        completed: true,
        completedAt: new Date(),
        notes: notes || null,
      },
    });

    res.json(progress);
  } catch (err) {
    console.error('Complete error:', err);
    res.status(500).json({ error: 'Server error' });
  }
});

// Unmark workout as complete
router.post('/uncomplete', authenticateToken, async (req, res) => {
  try {
    const { date } = req.body;
    const userId = req.user.userId;

    const targetDate = new Date(date);
    targetDate.setHours(0, 0, 0, 0);

    const progress = await prisma.userProgress.updateMany({
      where: { userId, date: targetDate },
      data: { completed: false, completedAt: null },
    });

    res.json({ success: true, progress });
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

// Update notes for a workout
router.patch('/notes', authenticateToken, async (req, res) => {
  try {
    const { date, notes } = req.body;
    const userId = req.user.userId;

    const targetDate = new Date(date);
    targetDate.setHours(0, 0, 0, 0);

    const progress = await prisma.userProgress.updateMany({
      where: { userId, date: targetDate },
      data: { notes },
    });

    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

// Get user stats (streaks, totals, etc.)
router.get('/stats', authenticateToken, async (req, res) => {
  try {
    const userId = req.user.userId;

    const allCompleted = await prisma.userProgress.findMany({
      where: { userId, completed: true },
      orderBy: { date: 'asc' },
    });

    const totalWorkouts = allCompleted.length;

    // Calculate current streak
    let currentStreak = 0;
    let bestStreak = 0;
    let tempStreak = 0;

    if (allCompleted.length > 0) {
      const today = new Date();
      today.setHours(0, 0, 0, 0);

      // Get all completed dates as strings
      const completedDates = new Set(
        allCompleted.map((p) => new Date(p.date).toISOString().split('T')[0])
      );

      // Calculate best streak
      let streakStart = null;
      for (let i = 0; i < allCompleted.length; i++) {
        const currentDate = new Date(allCompleted[i].date);
        currentDate.setHours(0, 0, 0, 0);

        if (i === 0) {
          tempStreak = 1;
          streakStart = currentDate;
        } else {
          const prevDate = new Date(allCompleted[i - 1].date);
          prevDate.setHours(0, 0, 0, 0);
          const diffDays = (currentDate - prevDate) / (1000 * 60 * 60 * 24);

          if (diffDays === 1) {
            tempStreak++;
          } else {
            bestStreak = Math.max(bestStreak, tempStreak);
            tempStreak = 1;
          }
        }
      }
      bestStreak = Math.max(bestStreak, tempStreak);

      // Calculate current streak (going backwards from today)
      let checkDate = new Date(today);
      currentStreak = 0;

      while (true) {
        const dateStr = checkDate.toISOString().split('T')[0];
        if (completedDates.has(dateStr)) {
          currentStreak++;
          checkDate.setDate(checkDate.getDate() - 1);
        } else {
          // Allow today to be incomplete (don't break streak)
          if (checkDate.getTime() === today.getTime()) {
            checkDate.setDate(checkDate.getDate() - 1);
            continue;
          }
          break;
        }
      }
    }

    // This week's completions (Mon-Sun)
    const now = new Date();
    const dayOfWeek = now.getDay();
    const daysToMonday = dayOfWeek === 0 ? -6 : 1 - dayOfWeek;
    const weekStart = new Date(now);
    weekStart.setDate(now.getDate() + daysToMonday);
    weekStart.setHours(0, 0, 0, 0);
    const weekEnd = new Date(weekStart);
    weekEnd.setDate(weekStart.getDate() + 6);
    weekEnd.setHours(23, 59, 59, 999);

    const thisWeekCompleted = allCompleted.filter((p) => {
      const d = new Date(p.date);
      return d >= weekStart && d <= weekEnd;
    }).length;

    // This month's completions
    const monthStart = new Date(now.getFullYear(), now.getMonth(), 1);
    const monthEnd = new Date(now.getFullYear(), now.getMonth() + 1, 0);
    monthEnd.setHours(23, 59, 59, 999);

    const thisMonthCompleted = allCompleted.filter((p) => {
      const d = new Date(p.date);
      return d >= monthStart && d <= monthEnd;
    }).length;

    // Total workout days in current month (Mon-Sat = 6 per week)
    const daysInMonth = monthEnd.getDate();
    let workoutDaysInMonth = 0;
    for (let d = 1; d <= daysInMonth; d++) {
      const date = new Date(now.getFullYear(), now.getMonth(), d);
      const dow = date.getDay();
      if (dow !== 0) workoutDaysInMonth++; // not Sunday
    }

    const monthlyCompletionPct =
      workoutDaysInMonth > 0
        ? Math.round((thisMonthCompleted / workoutDaysInMonth) * 100)
        : 0;

    const weeklyCompletionPct = Math.round((thisWeekCompleted / 6) * 100);

    res.json({
      totalWorkouts,
      currentStreak,
      bestStreak,
      thisWeekCompleted,
      weeklyCompletionPct: Math.min(weeklyCompletionPct, 100),
      thisMonthCompleted,
      monthlyCompletionPct: Math.min(monthlyCompletionPct, 100),
    });
  } catch (err) {
    console.error('Stats error:', err);
    res.status(500).json({ error: 'Server error' });
  }
});

// Get recent progress (last 30 days)
router.get('/recent', authenticateToken, async (req, res) => {
  try {
    const userId = req.user.userId;
    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

    const recent = await prisma.userProgress.findMany({
      where: {
        userId,
        date: { gte: thirtyDaysAgo },
      },
      include: {
        workoutDay: {
          select: { name: true, muscleGroups: true },
        },
      },
      orderBy: { date: 'desc' },
    });

    res.json(recent);
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;
