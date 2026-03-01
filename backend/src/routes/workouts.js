const express = require('express');
const { PrismaClient } = require('@prisma/client');
const { authenticateToken } = require('../middleware/auth');
const { getWorkoutDayByDayOfWeek } = require('../utils/workoutCalendar');

const router = express.Router();
const prisma = new PrismaClient();

// Get workout for a specific date
router.get('/date/:date', authenticateToken, async (req, res) => {
  try {
    const { date } = req.params;
    const userId = req.user.userId;

    const targetDate = new Date(date);
    targetDate.setHours(0, 0, 0, 0);

    const userPlan = await prisma.userPlan.findUnique({
      where: { userId },
      include: { plan: true },
    });

    if (!userPlan) {
      return res.status(404).json({ error: 'No workout plan assigned' });
    }

    const dayNumber = getWorkoutDayByDayOfWeek(targetDate);

    const workoutDay = await prisma.workoutDay.findFirst({
      where: {
        planId: userPlan.planId,
        dayNumber,
      },
      include: {
        exercises: {
          orderBy: { order: 'asc' },
          include: {
            exercise: true,
          },
        },
      },
    });

    if (!workoutDay) {
      return res.status(404).json({ error: 'Workout day not found' });
    }

    // Get progress for this date
    const progress = await prisma.userProgress.findUnique({
      where: {
        userId_date: {
          userId,
          date: targetDate,
        },
      },
    });

    res.json({
      workoutDay: {
        ...workoutDay,
        exercises: workoutDay.exercises.map((wde) => ({
          ...wde.exercise,
          order: wde.order,
        })),
      },
      progress,
    });
  } catch (err) {
    console.error('Get workout error:', err);
    res.status(500).json({ error: 'Server error' });
  }
});

// Get today's workout
router.get('/today', authenticateToken, async (req, res) => {
  try {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const dateStr = today.toISOString().split('T')[0];

    // Redirect to the date-specific endpoint logic
    const userId = req.user.userId;

    const userPlan = await prisma.userPlan.findUnique({
      where: { userId },
      include: { plan: true },
    });

    if (!userPlan) {
      return res.status(404).json({ error: 'No workout plan assigned' });
    }

    const dayNumber = getWorkoutDayByDayOfWeek(today);

    const workoutDay = await prisma.workoutDay.findFirst({
      where: {
        planId: userPlan.planId,
        dayNumber,
      },
      include: {
        exercises: {
          orderBy: { order: 'asc' },
          include: { exercise: true },
        },
      },
    });

    const progress = await prisma.userProgress.findUnique({
      where: {
        userId_date: {
          userId,
          date: today,
        },
      },
    });

    res.json({
      date: dateStr,
      workoutDay: {
        ...workoutDay,
        exercises: workoutDay.exercises.map((wde) => ({
          ...wde.exercise,
          order: wde.order,
        })),
      },
      progress,
    });
  } catch (err) {
    console.error('Today workout error:', err);
    res.status(500).json({ error: 'Server error' });
  }
});

// Get calendar data for a month
router.get('/calendar/:year/:month', authenticateToken, async (req, res) => {
  try {
    const { year, month } = req.params;
    const userId = req.user.userId;

    const y = parseInt(year);
    const m = parseInt(month) - 1; // 0-indexed

    const firstDay = new Date(y, m, 1);
    const lastDay = new Date(y, m + 1, 0);

    // Get all progress entries for this month
    const progressEntries = await prisma.userProgress.findMany({
      where: {
        userId,
        date: {
          gte: firstDay,
          lte: lastDay,
        },
      },
    });

    const progressMap = {};
    progressEntries.forEach((p) => {
      const dateStr = new Date(p.date).toISOString().split('T')[0];
      progressMap[dateStr] = p;
    });

    // Get plan info for muscle group colors
    const userPlan = await prisma.userPlan.findUnique({
      where: { userId },
      include: {
        plan: {
          include: { workoutDays: true },
        },
      },
    });

    const calendarDays = [];
    for (let d = new Date(firstDay); d <= lastDay; d.setDate(d.getDate() + 1)) {
      const dateStr = d.toISOString().split('T')[0];
      const dayNumber = getWorkoutDayByDayOfWeek(d);

      let workoutDay = null;
      if (userPlan) {
        workoutDay = userPlan.plan.workoutDays.find((wd) => wd.dayNumber === dayNumber);
      }

      calendarDays.push({
        date: dateStr,
        dayOfWeek: d.getDay(),
        workoutDay: workoutDay
          ? {
              id: workoutDay.id,
              dayNumber: workoutDay.dayNumber,
              name: workoutDay.name,
              muscleGroups: workoutDay.muscleGroups,
              difficulty: workoutDay.difficulty,
              estimatedMins: workoutDay.estimatedMins,
            }
          : null,
        progress: progressMap[dateStr] || null,
      });
    }

    res.json(calendarDays);
  } catch (err) {
    console.error('Calendar error:', err);
    res.status(500).json({ error: 'Server error' });
  }
});

// Get all workout plans
router.get('/plans', authenticateToken, async (req, res) => {
  try {
    const plans = await prisma.workoutPlan.findMany({
      include: {
        workoutDays: {
          orderBy: { dayNumber: 'asc' },
        },
      },
    });
    res.json(plans);
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;
