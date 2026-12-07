const WorkoutLog = require("../models/WorkoutLog");

const computeSessionTotals = (exercises = []) => {
    let totalVolume = 0;
    let totalSetsCompleted = 0;

    for (const exercise of exercises) {
        if (!Array.isArray(exercise.sets)) continue;
        for (const set of exercise.sets) {
            if (set.completed !== false) {
                totalSetsCompleted += 1;
                const weight = Number(set.weight) || 0;
                const reps = Number(set.reps) || 0;
                totalVolume += weight * reps;
            }
        }
    }

    return { totalVolume, totalSetsCompleted };
};

const toDateKey = (dateInput) => {
    const d = new Date(dateInput);
    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
};

const computeStreakDays = (logs) => {
    if (!logs.length) return 0;

    const uniqueDays = new Set(logs.map((l) => toDateKey(l.date || l.createdAt)));
    const today = new Date();
    const todayKey = toDateKey(today);

    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);
    const yesterdayKey = toDateKey(yesterday);

    if (!uniqueDays.has(todayKey) && !uniqueDays.has(yesterdayKey)) {
        return 0;
    }

    let streak = 0;
    const cursor = new Date(uniqueDays.has(todayKey) ? today : yesterday);

    while (uniqueDays.has(toDateKey(cursor))) {
        streak += 1;
        cursor.setDate(cursor.getDate() - 1);
    }

    return streak;
};

// POST /api/workout-logs
const createWorkoutLog = async (req, res) => {
    try {
        const {
            workoutPlanId,
            title,
            focus,
            date,
            durationMinutes,
            caloriesBurned,
            exercises,
            notes,
        } = req.body;

        if (!title || !title.trim()) {
            return res.status(400).json({
                success: false,
                message: "Workout title is required.",
            });
        }

        const cleanExercises = (Array.isArray(exercises) ? exercises : [])
            .filter((ex) => ex && ex.name && ex.name.trim())
            .map((ex) => ({
                name: ex.name.trim(),
                targetSets: Number(ex.targetSets) || 0,
                targetReps: ex.targetReps ? String(ex.targetReps) : "",
                sets: (Array.isArray(ex.sets) ? ex.sets : []).map((s, idx) => ({
                    setNumber: Number(s.setNumber) || idx + 1,
                    weight: Math.max(0, Number(s.weight) || 0),
                    reps: Math.max(0, Number(s.reps) || 0),
                    completed: s.completed !== false,
                })),
            }));

        if (cleanExercises.length === 0) {
            return res.status(400).json({
                success: false,
                message: "Add at least one exercise to log your workout.",
            });
        }

        const { totalVolume, totalSetsCompleted } = computeSessionTotals(cleanExercises);
        const duration = Math.max(0, Number(durationMinutes) || 0);
        const calories =
            caloriesBurned !== undefined && caloriesBurned !== ""
                ? Math.max(0, Number(caloriesBurned) || 0)
                : Math.round(duration * 6);

        const log = await WorkoutLog.create({
            user: req.user.id,
            workoutPlanId: workoutPlanId || null,
            title: title.trim(),
            focus: focus ? focus.trim() : "",
            date: date ? new Date(date) : new Date(),
            durationMinutes: duration,
            caloriesBurned: calories,
            exercises: cleanExercises,
            totalVolume,
            totalSetsCompleted,
            notes: notes ? notes.trim() : "",
        });

        res.status(201).json({
            success: true,
            message: "Workout session logged successfully!",
            log,
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({
            success: false,
            message: "Failed to log workout session.",
        });
    }
};

// GET /api/workout-logs
const getWorkoutLogs = async (req, res) => {
    try {
        const logs = await WorkoutLog.find({ user: req.user.id }).sort({
            date: -1,
            createdAt: -1,
        });

        res.json({
            success: true,
            logs,
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({
            success: false,
            message: "Failed to fetch workout logs.",
        });
    }
};

// GET /api/workout-logs/stats
const getWorkoutStats = async (req, res) => {
    try {
        const logs = await WorkoutLog.find({ user: req.user.id }).sort({
            date: 1,
            createdAt: 1,
        });

        const totalWorkouts = logs.length;
        const totalVolume = logs.reduce((sum, l) => sum + (l.totalVolume || 0), 0);
        const totalMinutes = logs.reduce((sum, l) => sum + (l.durationMinutes || 0), 0);
        const totalCalories = logs.reduce((sum, l) => sum + (l.caloriesBurned || 0), 0);
        const totalSets = logs.reduce((sum, l) => sum + (l.totalSetsCompleted || 0), 0);
        const currentStreak = computeStreakDays(logs);

        const sevenDaysAgo = new Date();
        sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
        const workoutsThisWeek = logs.filter(
            (l) => new Date(l.date || l.createdAt) >= sevenDaysAgo
        ).length;

        // Recent session trend (up to last 10 sessions)
        const recentSessions = logs.slice(-10).map((l) => ({
            date: new Date(l.date || l.createdAt).toLocaleDateString(undefined, {
                month: "short",
                day: "numeric",
            }),
            title: l.title,
            volume: l.totalVolume || 0,
            duration: l.durationMinutes || 0,
            sets: l.totalSetsCompleted || 0,
        }));

        // Personal records (max weight and best set volume per exercise)
        const prMap = new Map();
        for (const log of logs) {
            for (const ex of log.exercises || []) {
                const key = ex.name.trim().toLowerCase();
                for (const set of ex.sets || []) {
                    if (set.completed === false) continue;
                    const weight = Number(set.weight) || 0;
                    const reps = Number(set.reps) || 0;
                    if (weight <= 0 && reps <= 0) continue;

                    const existing = prMap.get(key);
                    if (
                        !existing ||
                        weight > existing.maxWeight ||
                        (weight === existing.maxWeight && reps > existing.repsAtMax)
                    ) {
                        prMap.set(key, {
                            exercise: ex.name.trim(),
                            maxWeight: weight,
                            repsAtMax: reps,
                            date: log.date || log.createdAt,
                        });
                    }
                }
            }
        }

        const personalRecords = Array.from(prMap.values())
            .sort((a, b) => b.maxWeight - a.maxWeight)
            .slice(0, 6);

        res.json({
            success: true,
            stats: {
                totalWorkouts,
                totalVolume,
                totalMinutes,
                totalCalories,
                totalSets,
                currentStreak,
                workoutsThisWeek,
                recentSessions,
                personalRecords,
            },
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({
            success: false,
            message: "Failed to fetch workout stats.",
        });
    }
};

// DELETE /api/workout-logs/:id
const deleteWorkoutLog = async (req, res) => {
    try {
        const log = await WorkoutLog.findById(req.params.id);

        if (!log) {
            return res.status(404).json({
                success: false,
                message: "Workout log not found.",
            });
        }

        if (log.user.toString() !== req.user.id) {
            return res.status(403).json({
                success: false,
                message: "Not authorized to delete this workout log.",
            });
        }

        await WorkoutLog.findByIdAndDelete(req.params.id);

        res.json({
            success: true,
            message: "Workout log deleted successfully.",
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({
            success: false,
            message: "Failed to delete workout log.",
        });
    }
};

module.exports = {
    createWorkoutLog,
    getWorkoutLogs,
    getWorkoutStats,
    deleteWorkoutLog,
};
