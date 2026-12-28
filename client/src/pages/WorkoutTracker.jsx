import { useEffect, useState, useMemo, useCallback } from "react";
import axios from "axios";
import { useLocation } from "react-router-dom";
import { toast } from "react-toastify";
import {
    Activity,
    Flame,
    Clock,
    Trophy,
    Play,
    Pause,
    RotateCcw,
    Plus,
    Trash2,
    Check,
    Dumbbell,
    CalendarDays,
    ChevronDown,
    ChevronUp,
    Save,
    Sparkles,
    Award
} from "lucide-react";
import {
    AreaChart,
    Area,
    XAxis,
    YAxis,
    Tooltip,
    CartesianGrid,
    ResponsiveContainer
} from "recharts";

const parseDefaultReps = (repsStr) => {
    if (!repsStr) return 10;
    const match = String(repsStr).match(/\d+/);
    return match ? Number(match[0]) : 10;
};

const buildExercisesFromDay = (day) => {
    if (!day?.exercises?.length) return [];
    return day.exercises.map((ex) => {
        const numSets = Math.max(1, Math.min(12, Number(ex.sets) || 3));
        const defaultReps = parseDefaultReps(ex.reps);
        return {
            name: ex.name,
            targetSets: numSets,
            targetReps: ex.reps ? String(ex.reps) : "",
            sets: Array.from({ length: numSets }, (_, idx) => ({
                setNumber: idx + 1,
                weight: "",
                reps: defaultReps,
                completed: true
            }))
        };
    });
};

const formatStopwatch = (seconds) => {
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    if (hrs > 0) {
        return `${String(hrs).padStart(2, "0")}:${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
    }
    return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
};

const WorkoutTracker = () => {
    const location = useLocation();
    const prefillState = location.state;

    const [logs, setLogs] = useState([]);
    const [stats, setStats] = useState({
        totalWorkouts: 0,
        totalVolume: 0,
        totalMinutes: 0,
        totalCalories: 0,
        totalSets: 0,
        currentStreak: 0,
        workoutsThisWeek: 0,
        recentSessions: [],
        personalRecords: []
    });
    const [savedPlans, setSavedPlans] = useState([]);
    const [selectedPlanOption, setSelectedPlanOption] = useState("");

    // Active session form state
    const [title, setTitle] = useState("Custom Workout Session");
    const [focus, setFocus] = useState("");
    const [workoutPlanId, setWorkoutPlanId] = useState(null);
    const [sessionDate, setSessionDate] = useState(() => new Date().toISOString().split("T")[0]);
    const [durationMinutes, setDurationMinutes] = useState("");
    const [caloriesBurned, setCaloriesBurned] = useState("");
    const [notes, setNotes] = useState("");
    const [exercises, setExercises] = useState([
        {
            name: "Bench Press",
            targetSets: 3,
            targetReps: "8-10",
            sets: [
                { setNumber: 1, weight: "", reps: 10, completed: true },
                { setNumber: 2, weight: "", reps: 10, completed: true },
                { setNumber: 3, weight: "", reps: 10, completed: true }
            ]
        }
    ]);
    const [newExerciseName, setNewExerciseName] = useState("");
    const [saving, setSaving] = useState(false);

    // Live stopwatch
    const [elapsedSeconds, setElapsedSeconds] = useState(0);
    const [timerRunning, setTimerRunning] = useState(false);

    // Expanded history cards
    const [expandedLogId, setExpandedLogId] = useState(null);

    const apiUrl = import.meta.env.VITE_API_URL;

    const fetchTrackerData = useCallback(async () => {
        try {
            const token = localStorage.getItem("token");
            const headers = { Authorization: `Bearer ${token}` };

            const [logsRes, statsRes, plansRes] = await Promise.all([
                axios.get(`${apiUrl}/workout-logs`, { headers }),
                axios.get(`${apiUrl}/workout-logs/stats`, { headers }),
                axios.get(`${apiUrl}/workout/history`, { headers })
            ]);

            setLogs(logsRes.data.logs || []);
            if (statsRes.data.stats) setStats(statsRes.data.stats);
            setSavedPlans(plansRes.data.workouts || []);
        } catch (error) {
            console.log(error);
            toast.error("Failed to load workout tracking data.");
        }
    }, [apiUrl]);

    useEffect(() => {
        fetchTrackerData();
    }, [fetchTrackerData]);

    // Handle prefill when navigated from Workout / WorkoutDetails
    useEffect(() => {
        if (prefillState?.prefillDay) {
            const day = prefillState.prefillDay;
            setTitle(`${day.day}${day.focus ? ` — ${day.focus}` : ""}`);
            setFocus(day.focus || prefillState.goal || "");
            setWorkoutPlanId(prefillState.planId || null);
            const built = buildExercisesFromDay(day);
            if (built.length > 0) {
                setExercises(built);
            }
            toast.info(`Loaded ${day.day} into tracker`);
        }
    }, [prefillState]);

    useEffect(() => {
        if (!timerRunning) return;
        const interval = setInterval(() => {
            setElapsedSeconds((prev) => prev + 1);
        }, 1000);
        return () => clearInterval(interval);
    }, [timerRunning]);

    const planDayOptions = useMemo(() => {
        const opts = [];
        for (const plan of savedPlans) {
            const days = plan?.workoutPlan?.days || [];
            days.forEach((day, idx) => {
                opts.push({
                    key: `${plan._id}::${idx}`,
                    planId: plan._id,
                    goal: plan.goal,
                    day,
                    label: `${plan.goal} — ${day.day}${day.focus ? ` (${day.focus})` : ""}`
                });
            });
        }
        return opts;
    }, [savedPlans]);

    const handleSelectPlanDay = (e) => {
        const key = e.target.value;
        setSelectedPlanOption(key);
        const found = planDayOptions.find((o) => o.key === key);
        if (!found) return;

        setTitle(`${found.day.day}${found.day.focus ? ` — ${found.day.focus}` : ""}`);
        setFocus(found.day.focus || found.goal || "");
        setWorkoutPlanId(found.planId);
        const built = buildExercisesFromDay(found.day);
        if (built.length > 0) setExercises(built);
        toast.info(`Loaded ${found.day.day} exercises`);
    };

    const handleAddExercise = () => {
        const trimmed = newExerciseName.trim();
        if (!trimmed) {
            toast.warning("Enter an exercise name first.");
            return;
        }
        setExercises((prev) => [
            ...prev,
            {
                name: trimmed,
                targetSets: 3,
                targetReps: "8-12",
                sets: [
                    { setNumber: 1, weight: "", reps: 10, completed: true },
                    { setNumber: 2, weight: "", reps: 10, completed: true },
                    { setNumber: 3, weight: "", reps: 10, completed: true }
                ]
            }
        ]);
        setNewExerciseName("");
    };

    const handleRemoveExercise = (exIdx) => {
        setExercises((prev) => prev.filter((_, i) => i !== exIdx));
    };

    const handleAddSet = (exIdx) => {
        setExercises((prev) =>
            prev.map((ex, idx) => {
                if (idx !== exIdx) return ex;
                const lastSet = ex.sets[ex.sets.length - 1];
                return {
                    ...ex,
                    sets: [
                        ...ex.sets,
                        {
                            setNumber: ex.sets.length + 1,
                            weight: lastSet ? lastSet.weight : "",
                            reps: lastSet ? lastSet.reps : 10,
                            completed: true
                        }
                    ]
                };
            })
        );
    };

    const handleRemoveSet = (exIdx, setIdx) => {
        setExercises((prev) =>
            prev.map((ex, idx) => {
                if (idx !== exIdx) return ex;
                const updatedSets = ex.sets
                    .filter((_, sIdx) => sIdx !== setIdx)
                    .map((s, i) => ({ ...s, setNumber: i + 1 }));
                return { ...ex, sets: updatedSets };
            })
        );
    };

    const handleSetChange = (exIdx, setIdx, field, value) => {
        setExercises((prev) =>
            prev.map((ex, idx) => {
                if (idx !== exIdx) return ex;
                const updatedSets = ex.sets.map((s, sIdx) =>
                    sIdx === setIdx ? { ...s, [field]: value } : s
                );
                return { ...ex, sets: updatedSets };
            })
        );
    };

    const liveTotals = useMemo(() => {
        let volume = 0;
        let completedSets = 0;
        for (const ex of exercises) {
            for (const s of ex.sets) {
                if (s.completed) {
                    completedSets += 1;
                    volume += (Number(s.weight) || 0) * (Number(s.reps) || 0);
                }
            }
        }
        return { volume, completedSets };
    }, [exercises]);

    const effectiveDuration =
        durationMinutes !== ""
            ? Number(durationMinutes) || 0
            : Math.max(0, Math.round(elapsedSeconds / 60));

    const handleSaveWorkout = async (e) => {
        e.preventDefault();

        if (!title.trim()) {
            toast.warning("Please enter a workout title.");
            return;
        }
        if (exercises.length === 0) {
            toast.warning("Add at least one exercise before saving.");
            return;
        }

        try {
            setSaving(true);
            const token = localStorage.getItem("token");

            const payload = {
                workoutPlanId,
                title: title.trim(),
                focus: focus.trim(),
                date: sessionDate,
                durationMinutes: effectiveDuration,
                caloriesBurned: caloriesBurned !== "" ? Number(caloriesBurned) : undefined,
                exercises,
                notes
            };

            const res = await axios.post(`${apiUrl}/workout-logs`, payload, {
                headers: { Authorization: `Bearer ${token}` }
            });

            toast.success(res.data.message || "Workout session logged!");
            setTimerRunning(false);
            setElapsedSeconds(0);
            setDurationMinutes("");
            setCaloriesBurned("");
            setNotes("");
            await fetchTrackerData();
        } catch (error) {
            console.log(error);
            toast.error(error.response?.data?.message || "Failed to log workout.");
        } finally {
            setSaving(false);
        }
    };

    const handleDeleteLog = async (id) => {
        const confirmed = window.confirm("Delete this logged workout session?");
        if (!confirmed) return;

        try {
            const token = localStorage.getItem("token");
            await axios.delete(`${apiUrl}/workout-logs/${id}`, {
                headers: { Authorization: `Bearer ${token}` }
            });
            toast.success("Workout session deleted.");
            await fetchTrackerData();
        } catch (error) {
            console.log(error);
            toast.error("Failed to delete workout session.");
        }
    };

    const statCards = [
        {
            label: "Sessions Logged",
            value: stats.totalWorkouts,
            sub: `${stats.workoutsThisWeek} this week`,
            icon: Activity
        },
        {
            label: "Current Streak",
            value: `${stats.currentStreak}d`,
            sub: "Consecutive days",
            icon: Flame
        },
        {
            label: "Total Volume",
            value: `${Number(stats.totalVolume || 0).toLocaleString()} kg`,
            sub: `${stats.totalSets} sets completed`,
            icon: Dumbbell
        },
        {
            label: "Training Time",
            value: `${stats.totalMinutes} min`,
            sub: `${stats.totalCalories} kcal est.`,
            icon: Clock
        }
    ];

    const inputClass = "w-full rounded-xl px-4 py-2.5 text-sm sm:text-base outline-none transition";

    return (
        <div className="min-h-screen py-6 sm:py-10">
            <div className="max-w-7xl mx-auto px-3 sm:px-6 font-body">
                {/* Header */}
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
                    <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-2xl authkit-icon-tile flex items-center justify-center shrink-0">
                            <Activity className="text-[#C8DAF6]" size={24} />
                        </div>

                        <div>
                            <h1 className="font-display text-2xl sm:text-4xl font-bold heading-gradient">
                                Workout Tracker
                            </h1>
                            <p className="text-sm sm:text-base mt-1 text-[#98A3B8]">
                                Log sets, weights, duration, and track your progressive overload.
                            </p>
                        </div>
                    </div>

                    {/* Live Stopwatch Pill */}
                    <div className="authkit-card-subtle rounded-2xl px-4 py-3 flex items-center gap-3 self-start sm:self-auto">
                        <Clock size={18} className="text-[#8AB4F8]" />
                        <span className="font-display text-xl font-bold tabular-nums text-[#EEF2F8]">
                            {formatStopwatch(elapsedSeconds)}
                        </span>
                        <div className="flex items-center gap-1.5 ml-1">
                            <button
                                type="button"
                                onClick={() => setTimerRunning((r) => !r)}
                                className="btn-authkit-glass px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1"
                            >
                                {timerRunning ? <Pause size={13} /> : <Play size={13} />}
                                {timerRunning ? "Pause" : "Start"}
                            </button>
                            <button
                                type="button"
                                onClick={() => {
                                    setTimerRunning(false);
                                    setElapsedSeconds(0);
                                }}
                                className="btn-authkit-outline p-1.5 rounded-lg text-[#98A3B8]"
                                title="Reset timer"
                            >
                                <RotateCcw size={13} />
                            </button>
                        </div>
                    </div>
                </div>

                {/* Top KPI Strip */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6 mb-8">
                    {statCards.map(({ label, value, sub, icon: Icon }) => (
                        <div
                            key={label}
                            className="authkit-card-subtle rounded-2xl p-4 sm:p-6 transition hover:border-[rgba(186,208,245,0.3)]"
                        >
                            <div className="w-10 h-10 rounded-xl authkit-icon-tile flex items-center justify-center mb-3">
                                <Icon size={18} className="text-[#C8DAF6]" />
                            </div>
                            <p className="text-xs sm:text-sm text-[#98A3B8]">{label}</p>
                            <h2 className="font-display text-2xl sm:text-3xl font-bold mt-1 heading-gradient">
                                {value}
                            </h2>
                            <p className="text-xs text-[#6C7689] mt-1">{sub}</p>
                        </div>
                    ))}
                </div>

                {/* Active Session Logger */}
                <form onSubmit={handleSaveWorkout} className="authkit-card rounded-3xl p-5 sm:p-8 mb-8 relative">
                    <span className="absolute top-3.5 left-3.5 w-1 h-1 rounded-full bg-white/30" />
                    <span className="absolute top-3.5 right-3.5 w-1 h-1 rounded-full bg-white/30" />

                    <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 pb-6 border-b border-[rgba(168,192,232,0.12)]">
                        <div className="flex items-center gap-2.5">
                            <Sparkles size={20} className="text-[#8AB4F8]" />
                            <h2 className="font-display text-xl sm:text-2xl font-bold text-[#EEF2F8]">
                                Log Workout Session
                            </h2>
                        </div>

                        {planDayOptions.length > 0 && (
                            <div className="w-full lg:w-80">
                                <select
                                    value={selectedPlanOption}
                                    onChange={handleSelectPlanDay}
                                    className={inputClass}
                                >
                                    <option value="">Import from AI Workout Plan...</option>
                                    {planDayOptions.map((opt) => (
                                        <option key={opt.key} value={opt.key}>
                                            {opt.label}
                                        </option>
                                    ))}
                                </select>
                            </div>
                        )}
                    </div>

                    {/* Session Metadata */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 mt-6">
                        <div className="lg:col-span-2">
                            <label className="block text-xs font-medium text-[#CBD5E1] mb-1.5">
                                Session Title
                            </label>
                            <input
                                type="text"
                                value={title}
                                onChange={(e) => setTitle(e.target.value)}
                                placeholder="e.g., Push Day"
                                className={inputClass}
                                required
                            />
                        </div>

                        <div>
                            <label className="block text-xs font-medium text-[#CBD5E1] mb-1.5">
                                Muscle Focus
                            </label>
                            <input
                                type="text"
                                value={focus}
                                onChange={(e) => setFocus(e.target.value)}
                                placeholder="e.g., Chest & Triceps"
                                className={inputClass}
                            />
                        </div>

                        <div>
                            <label className="block text-xs font-medium text-[#CBD5E1] mb-1.5">
                                Date
                            </label>
                            <input
                                type="date"
                                value={sessionDate}
                                onChange={(e) => setSessionDate(e.target.value)}
                                className={inputClass}
                            />
                        </div>

                        <div className="grid grid-cols-2 gap-2">
                            <div>
                                <label className="block text-xs font-medium text-[#CBD5E1] mb-1.5">
                                    Min
                                </label>
                                <input
                                    type="number"
                                    min="0"
                                    value={durationMinutes}
                                    onChange={(e) => setDurationMinutes(e.target.value)}
                                    placeholder={String(Math.round(elapsedSeconds / 60) || 45)}
                                    className={inputClass}
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-medium text-[#CBD5E1] mb-1.5">
                                    Kcal
                                </label>
                                <input
                                    type="number"
                                    min="0"
                                    value={caloriesBurned}
                                    onChange={(e) => setCaloriesBurned(e.target.value)}
                                    placeholder="Auto"
                                    className={inputClass}
                                />
                            </div>
                        </div>
                    </div>

                    {/* Exercise List */}
                    <div className="mt-8 space-y-5">
                        {exercises.map((ex, exIdx) => (
                            <div
                                key={exIdx}
                                className="authkit-card-subtle rounded-2xl p-4 sm:p-6"
                            >
                                <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                                    <div className="flex items-center gap-3 flex-1 min-w-[200px]">
                                        <div className="w-9 h-9 rounded-xl authkit-icon-tile flex items-center justify-center shrink-0">
                                            <Dumbbell size={16} className="text-[#C8DAF6]" />
                                        </div>
                                        <input
                                            type="text"
                                            value={ex.name}
                                            onChange={(e) =>
                                                setExercises((prev) =>
                                                    prev.map((item, i) =>
                                                        i === exIdx ? { ...item, name: e.target.value } : item
                                                    )
                                                )
                                            }
                                            className="font-display font-bold text-base sm:text-lg px-3 py-1.5 rounded-lg w-full max-w-xs"
                                        />
                                        {ex.targetReps && (
                                            <span className="hidden sm:inline-block text-xs px-2.5 py-1 rounded-full bg-[#161D2F] text-[#B8D0F8] border border-[rgba(138,180,248,0.22)]">
                                                Target: {ex.targetSets} × {ex.targetReps}
                                            </span>
                                        )}
                                    </div>

                                    <button
                                        type="button"
                                        onClick={() => handleRemoveExercise(exIdx)}
                                        className="text-xs px-3 py-1.5 rounded-lg bg-[rgba(248,113,113,0.12)] text-[#FCA5A5] border border-[rgba(248,113,113,0.25)] flex items-center gap-1 hover:opacity-90"
                                    >
                                        <Trash2 size={13} />
                                        Remove
                                    </button>
                                </div>

                                {/* Sets Table */}
                                <div className="space-y-2.5">
                                    <div className="grid grid-cols-12 gap-2 text-[11px] uppercase tracking-wider text-[#6C7689] px-1">
                                        <div className="col-span-2">Set</div>
                                        <div className="col-span-4">Weight (kg)</div>
                                        <div className="col-span-3">Reps</div>
                                        <div className="col-span-3 text-right">Status</div>
                                    </div>

                                    {ex.sets.map((s, setIdx) => (
                                        <div
                                            key={setIdx}
                                            className={`grid grid-cols-12 gap-2 items-center rounded-xl p-2 transition ${
                                                s.completed
                                                    ? "bg-[#111727]/80 border border-[rgba(138,180,248,0.18)]"
                                                    : "bg-[#0B0E17]/60 border border-transparent opacity-65"
                                            }`}
                                        >
                                            <div className="col-span-2 text-sm font-semibold text-[#C8DAF6] pl-2">
                                                #{s.setNumber}
                                            </div>

                                            <div className="col-span-4">
                                                <input
                                                    type="number"
                                                    min="0"
                                                    step="0.5"
                                                    placeholder="0"
                                                    value={s.weight}
                                                    onChange={(e) =>
                                                        handleSetChange(exIdx, setIdx, "weight", e.target.value)
                                                    }
                                                    className="w-full rounded-lg px-3 py-1.5 text-sm"
                                                />
                                            </div>

                                            <div className="col-span-3">
                                                <input
                                                    type="number"
                                                    min="0"
                                                    placeholder="0"
                                                    value={s.reps}
                                                    onChange={(e) =>
                                                        handleSetChange(exIdx, setIdx, "reps", e.target.value)
                                                    }
                                                    className="w-full rounded-lg px-3 py-1.5 text-sm"
                                                />
                                            </div>

                                            <div className="col-span-3 flex items-center justify-end gap-1.5">
                                                <button
                                                    type="button"
                                                    onClick={() =>
                                                        handleSetChange(exIdx, setIdx, "completed", !s.completed)
                                                    }
                                                    className={`w-8 h-8 rounded-lg flex items-center justify-center border transition ${
                                                        s.completed
                                                            ? "bg-[rgba(110,231,183,0.16)] border-[rgba(110,231,183,0.4)] text-[#6EE7B7]"
                                                            : "bg-white/5 border-white/10 text-[#6C7689]"
                                                    }`}
                                                    title={s.completed ? "Completed" : "Mark completed"}
                                                >
                                                    <Check size={15} />
                                                </button>

                                                {ex.sets.length > 1 && (
                                                    <button
                                                        type="button"
                                                        onClick={() => handleRemoveSet(exIdx, setIdx)}
                                                        className="w-8 h-8 rounded-lg flex items-center justify-center text-[#6C7689] hover:text-[#FCA5A5] hover:bg-[rgba(248,113,113,0.1)]"
                                                        title="Remove set"
                                                    >
                                                        <Trash2 size={14} />
                                                    </button>
                                                )}
                                            </div>
                                        </div>
                                    ))}
                                </div>

                                <button
                                    type="button"
                                    onClick={() => handleAddSet(exIdx)}
                                    className="btn-authkit-outline mt-3 px-3.5 py-1.5 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5"
                                >
                                    <Plus size={14} />
                                    Add Set
                                </button>
                            </div>
                        ))}
                    </div>

                    {/* Add Exercise Bar */}
                    <div className="mt-5 flex flex-col sm:flex-row gap-3">
                        <input
                            type="text"
                            value={newExerciseName}
                            onChange={(e) => setNewExerciseName(e.target.value)}
                            onKeyDown={(e) => {
                                if (e.key === "Enter") {
                                    e.preventDefault();
                                    handleAddExercise();
                                }
                            }}
                            placeholder="Add another exercise (e.g., Overhead Press, Squat)..."
                            className="flex-1 rounded-xl px-4 py-2.5 text-sm sm:text-base"
                        />
                        <button
                            type="button"
                            onClick={handleAddExercise}
                            className="btn-authkit-glass px-5 py-2.5 rounded-xl text-sm font-semibold inline-flex items-center justify-center gap-2 whitespace-nowrap"
                        >
                            <Plus size={16} />
                            Add Exercise
                        </button>
                    </div>

                    {/* Notes */}
                    <div className="mt-5">
                        <textarea
                            rows="2"
                            value={notes}
                            onChange={(e) => setNotes(e.target.value)}
                            placeholder="Session notes (energy level, PRs, form cues)..."
                            className="w-full rounded-xl px-4 py-3 text-sm"
                        />
                    </div>

                    {/* Summary & Save */}
                    <div className="mt-6 pt-5 border-t border-[rgba(168,192,232,0.14)] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                        <div className="flex flex-wrap gap-3 text-sm">
                            <span className="tag-chip">
                                Sets Completed: <strong className="text-[#EEF2F8]">{liveTotals.completedSets}</strong>
                            </span>
                            <span className="tag-chip">
                                Live Volume: <strong className="text-[#8AB4F8]">{liveTotals.volume.toLocaleString()} kg</strong>
                            </span>
                            <span className="tag-chip">
                                Duration: <strong className="text-[#EEF2F8]">{effectiveDuration} min</strong>
                            </span>
                        </div>

                        <button
                            type="submit"
                            disabled={saving}
                            className="btn-authkit-primary px-7 py-3.5 rounded-xl font-semibold flex items-center justify-center gap-2 disabled:opacity-50"
                        >
                            <Save size={18} />
                            {saving ? "Saving Workout..." : "Finish & Save Workout"}
                        </button>
                    </div>
                </form>

                {/* Analytics Chart + Personal Records */}
                <div className="grid lg:grid-cols-3 gap-6 mb-8">
                    <div className="lg:col-span-2 authkit-card rounded-2xl p-5 sm:p-6">
                        <div className="flex items-center gap-2.5 mb-5">
                            <Activity size={20} className="text-[#8AB4F8]" />
                            <h2 className="font-display text-lg sm:text-2xl font-bold heading-gradient">
                                Training Volume Trend
                            </h2>
                        </div>

                        {stats.recentSessions.length === 0 ? (
                            <div className="text-center py-16 text-[#98A3B8] text-sm">
                                Log your first workout session above to visualize volume trends.
                            </div>
                        ) : (
                            <ResponsiveContainer width="100%" height={280}>
                                <AreaChart data={stats.recentSessions}>
                                    <defs>
                                        <linearGradient id="volumeFill" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor="#8AB4F8" stopOpacity={0.38} />
                                            <stop offset="95%" stopColor="#8AB4F8" stopOpacity={0.0} />
                                        </linearGradient>
                                    </defs>
                                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(168, 192, 232, 0.1)" />
                                    <XAxis
                                        dataKey="date"
                                        tick={{ fill: "#98A3B8", fontSize: 12 }}
                                        stroke="rgba(168, 192, 232, 0.2)"
                                    />
                                    <YAxis
                                        tick={{ fill: "#98A3B8", fontSize: 12 }}
                                        stroke="rgba(168, 192, 232, 0.2)"
                                    />
                                    <Tooltip
                                        contentStyle={{
                                            backgroundColor: "#0D111C",
                                            border: "1px solid rgba(168, 192, 232, 0.22)",
                                            borderRadius: "12px",
                                            fontSize: "13px",
                                            color: "#EEF2F8"
                                        }}
                                        formatter={(val) => [`${Number(val).toLocaleString()} kg`, "Volume"]}
                                    />
                                    <Area
                                        type="monotone"
                                        dataKey="volume"
                                        stroke="#8AB4F8"
                                        strokeWidth={2.5}
                                        fill="url(#volumeFill)"
                                    />
                                </AreaChart>
                            </ResponsiveContainer>
                        )}
                    </div>

                    <div className="authkit-card rounded-2xl p-5 sm:p-6">
                        <div className="flex items-center gap-2.5 mb-5">
                            <Trophy size={20} className="text-[#8AB4F8]" />
                            <h2 className="font-display text-lg sm:text-2xl font-bold heading-gradient">
                                Personal Records
                            </h2>
                        </div>

                        {stats.personalRecords.length === 0 ? (
                            <div className="text-center py-12 text-[#98A3B8] text-sm">
                                <Award size={28} className="mx-auto mb-3 text-[#6C7689]" />
                                Log sets with weights to unlock your PR leaderboard.
                            </div>
                        ) : (
                            <div className="space-y-3">
                                {stats.personalRecords.map((pr) => (
                                    <div
                                        key={pr.exercise}
                                        className="authkit-card-subtle rounded-xl px-4 py-3 flex items-center justify-between gap-3"
                                    >
                                        <div className="min-w-0">
                                            <p className="font-semibold text-sm text-[#EEF2F8] truncate">
                                                {pr.exercise}
                                            </p>
                                            <p className="text-xs text-[#6C7689]">
                                                {new Date(pr.date).toLocaleDateString()}
                                            </p>
                                        </div>
                                        <div className="text-right shrink-0">
                                            <p className="font-display font-bold text-base text-[#8AB4F8]">
                                                {pr.maxWeight} kg
                                            </p>
                                            <p className="text-xs text-[#98A3B8]">
                                                {pr.repsAtMax} reps
                                            </p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </div>

                {/* Logged Sessions History */}
                <div className="authkit-card rounded-3xl p-5 sm:p-8">
                    <div className="flex items-center gap-2.5 mb-6">
                        <CalendarDays size={20} className="text-[#8AB4F8]" />
                        <h2 className="font-display text-xl sm:text-2xl font-bold heading-gradient">
                            Logged Sessions
                        </h2>
                    </div>

                    {logs.length === 0 ? (
                        <div className="text-center py-12 text-[#98A3B8]">
                            No workout sessions logged yet. Start tracking above!
                        </div>
                    ) : (
                        <div className="space-y-4">
                            {logs.map((log) => {
                                const isExpanded = expandedLogId === log._id;
                                return (
                                    <div
                                        key={log._id}
                                        className="authkit-card-subtle rounded-2xl p-4 sm:p-6 transition hover:border-[rgba(186,208,245,0.28)]"
                                    >
                                        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                                            <div>
                                                <div className="flex flex-wrap items-center gap-2">
                                                    <h3 className="font-display text-lg sm:text-xl font-bold text-[#EEF2F8]">
                                                        {log.title}
                                                    </h3>
                                                    {log.focus && (
                                                        <span className="text-xs px-2.5 py-0.5 rounded-full bg-[#161D2F] text-[#B8D0F8] border border-[rgba(138,180,248,0.22)]">
                                                            {log.focus}
                                                        </span>
                                                    )}
                                                </div>
                                                <p className="text-xs sm:text-sm text-[#98A3B8] mt-1">
                                                    {new Date(log.date || log.createdAt).toLocaleDateString()} •{" "}
                                                    {log.exercises?.length || 0} exercises •{" "}
                                                    {log.totalSetsCompleted || 0} sets •{" "}
                                                    <span className="text-[#8AB4F8] font-medium">
                                                        {Number(log.totalVolume || 0).toLocaleString()} kg
                                                    </span>{" "}
                                                    • {log.durationMinutes || 0} min
                                                </p>
                                            </div>

                                            <div className="flex items-center gap-2">
                                                <button
                                                    type="button"
                                                    onClick={() =>
                                                        setExpandedLogId(isExpanded ? null : log._id)
                                                    }
                                                    className="btn-authkit-outline px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium inline-flex items-center gap-1.5"
                                                >
                                                    {isExpanded ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
                                                    {isExpanded ? "Hide" : "Details"}
                                                </button>
                                                <button
                                                    type="button"
                                                    onClick={() => handleDeleteLog(log._id)}
                                                    className="px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium bg-[rgba(248,113,113,0.12)] text-[#FCA5A5] border border-[rgba(248,113,113,0.25)] inline-flex items-center gap-1.5 hover:opacity-90"
                                                >
                                                    <Trash2 size={14} />
                                                    Delete
                                                </button>
                                            </div>
                                        </div>

                                        {isExpanded && (
                                            <div className="mt-5 pt-4 border-t border-[rgba(168,192,232,0.12)] space-y-3">
                                                {log.exercises?.map((ex, idx) => (
                                                    <div
                                                        key={idx}
                                                        className="bg-[#0A0E17] border border-[rgba(168,192,232,0.12)] rounded-xl p-3.5"
                                                    >
                                                        <p className="font-semibold text-sm text-[#EEF2F8] mb-2">
                                                            {ex.name}
                                                        </p>
                                                        <div className="flex flex-wrap gap-2">
                                                            {ex.sets?.map((s, sIdx) => (
                                                                <span
                                                                    key={sIdx}
                                                                    className="text-xs px-2.5 py-1 rounded-md bg-[#141A29] text-[#CBD5E1] border border-[rgba(168,192,232,0.14)]"
                                                                >
                                                                    Set {s.setNumber}: {s.weight} kg × {s.reps}
                                                                </span>
                                                            ))}
                                                        </div>
                                                    </div>
                                                ))}
                                                {log.notes && (
                                                    <p className="text-xs sm:text-sm text-[#98A3B8] italic">
                                                        Notes: {log.notes}
                                                    </p>
                                                )}
                                            </div>
                                        )}
                                    </div>
                                );
                            })}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default WorkoutTracker;
