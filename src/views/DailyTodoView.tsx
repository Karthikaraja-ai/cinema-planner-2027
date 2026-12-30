import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  Calendar as CalendarIcon,
  Check,
  ChevronLeft,
  ChevronRight,
  Clock,
  Edit3,
  History,
  ListTodo,
  Plus,
  Star,
  Trash2,
  X,
} from 'lucide-react';
import { PageFooter, PageHeader } from '../components/PageHeader';
import { WashiTape } from '../components/ScrapbookArt';
import { MONTHS } from '../data/months';
import { createEmptyDailyTodoDay } from '../hooks/usePlannerStore';
import type {
  DailyTaskCategory,
  DailyTaskItem,
  DailyTaskPriority,
  DailyTimeSlot,
  DailyTodoDayState,
} from '../types';

export const DAILY_CATEGORIES: DailyTaskCategory[] = [
  'Academic',
  'AI/ML Career',
  'Coding Practice',
  'Projects',
  'Personal',
  'Health',
  'Finance',
  'Other',
];

const CATEGORY_COLORS: Record<DailyTaskCategory, string> = {
  Academic: '#A8D5E4',
  'AI/ML Career': '#F2C6DC',
  'Coding Practice': '#CFE7D3',
  Projects: '#FAE9A0',
  Personal: '#F7ECE7',
  Health: '#CFE7D3',
  Finance: '#FAE9A0',
  Other: '#F5EFE3',
};

const PRIORITIES: DailyTaskPriority[] = ['High', 'Medium', 'Low'];

const PRIORITY_STYLES: Record<DailyTaskPriority, string> = {
  High: 'bg-coral-soft text-ink border-coral',
  Medium: 'bg-butter text-ink border-ink/50',
  Low: 'bg-sage/70 text-ink border-forest/40',
};

const TIME_SLOTS: DailyTimeSlot[] = ['Morning', 'Afternoon', 'Evening'];

function pad2(n: number) {
  return String(n).padStart(2, '0');
}

function clamp2027(dateStr: string): string {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) return '2027-01-01';
  if (dateStr < '2027-01-01') return '2027-01-01';
  if (dateStr > '2027-12-31') return '2027-12-31';
  return dateStr;
}

function shiftDate2027(dateStr: string, deltaDays: number): string {
  const [y, m, d] = dateStr.split('-').map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d + deltaDays));
  const next = `${dt.getUTCFullYear()}-${pad2(dt.getUTCMonth() + 1)}-${pad2(dt.getUTCDate())}`;
  return clamp2027(next);
}

function formatReadableDate(dateStr: string): { label: string; dow: string; holiday?: string; tamil: string } {
  const [y, m, d] = dateStr.split('-').map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d));
  const dow = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'][dt.getUTCDay()];
  const meta = MONTHS[(m || 1) - 1] || MONTHS[0];
  return {
    label: `${d} ${meta.name} ${y}`,
    dow,
    holiday: meta.holidays[d],
    tamil: meta.tamil,
  };
}

interface DailyTodoViewProps {
  selectedDate: string;
  onSelectDate: (date: string) => void;
  allDailyTodos: Record<string, DailyTodoDayState>;
  onUpdateDay: (dateKey: string, updater: (prev: DailyTodoDayState) => DailyTodoDayState) => void;
  onCarryForward: (fromDate: string, toDate: string, taskIds: string[]) => void;
}

export const DailyTodoView: React.FC<DailyTodoViewProps> = ({
  selectedDate,
  onSelectDate,
  allDailyTodos,
  onUpdateDay,
  onCarryForward,
}) => {
  const safeDate = clamp2027(selectedDate);
  const dayState = allDailyTodos[safeDate] || createEmptyDailyTodoDay();
  const dateInfo = formatReadableDate(safeDate);
  const tomorrow = shiftDate2027(safeDate, 1);

  // Quick Add state
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState<DailyTaskCategory>('Academic');
  const [priority, setPriority] = useState<DailyTaskPriority>('Medium');
  const [timeSlot, setTimeSlot] = useState<DailyTimeSlot>('Morning');
  const [isTop3, setIsTop3] = useState(false);

  // Filters & view state
  const [statusFilter, setStatusFilter] = useState<'all' | 'pending' | 'completed'>('all');
  const [slotFilter, setSlotFilter] = useState<'all' | DailyTimeSlot>('all');
  const [categoryFilter, setCategoryFilter] = useState<'all' | DailyTaskCategory>('all');
  const [showHistory, setShowHistory] = useState(false);

  // Edit modal state
  const [editingTask, setEditingTask] = useState<DailyTaskItem | null>(null);

  // Carry forward modal state
  const [carryTaskIds, setCarryTaskIds] = useState<string[] | null>(null);
  const [carryTargetDate, setCarryTargetDate] = useState<string>(tomorrow);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const tasks = dayState.tasks;
  const completedTasks = useMemo(() => tasks.filter((t) => t.completed), [tasks]);
  const pendingTasks = useMemo(() => tasks.filter((t) => !t.completed), [tasks]);
  const top3Tasks = useMemo(() => tasks.filter((t) => t.isTop3).slice(0, 3), [tasks]);
  const progressPct = tasks.length > 0 ? Math.round((completedTasks.length / tasks.length) * 100) : 0;

  const filteredTasks = useMemo(
    () =>
      tasks.filter((t) => {
        if (statusFilter === 'pending' && t.completed) return false;
        if (statusFilter === 'completed' && !t.completed) return false;
        if (slotFilter !== 'all' && t.timeSlot !== slotFilter) return false;
        if (categoryFilter !== 'all' && t.category !== categoryFilter) return false;
        return true;
      }),
    [tasks, statusFilter, slotFilter, categoryFilter]
  );

  const historyEntries = useMemo(() => {
    return Object.entries(allDailyTodos)
      .filter(([key, val]) => key !== safeDate && (val.tasks.length > 0 || val.reviewNotes.trim().length > 0))
      .sort(([a], [b]) => (a < b ? 1 : -1))
      .map(([dateKey, val]) => ({
        dateKey,
        total: val.tasks.length,
        done: val.tasks.filter((t) => t.completed).length,
        hasNotes: val.reviewNotes.trim().length > 0,
      }));
  }, [allDailyTodos, safeDate]);

  const showToast = (msg: string) => {
    setToastMsg(msg);
    window.setTimeout(() => setToastMsg(null), 2400);
  };

  const handleQuickAdd = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanTitle = title.trim();
    if (!cleanTitle) return;

    const currentTop3Count = tasks.filter((t) => t.isTop3).length;
    const pinToTop3 = isTop3 && currentTop3Count < 3;

    const newTask: DailyTaskItem = {
      id: `dt-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      title: cleanTitle,
      description: description.trim(),
      category,
      priority,
      timeSlot,
      completed: false,
      isTop3: pinToTop3,
      createdAt: new Date().toISOString(),
    };

    onUpdateDay(safeDate, (prev) => ({
      ...prev,
      tasks: [...prev.tasks, newTask],
    }));

    setTitle('');
    setDescription('');
    setIsTop3(false);
    if (isTop3 && currentTop3Count >= 3) {
      showToast('Added to task list (Top 3 is already full)');
    }
  };

  const toggleComplete = (id: string) => {
    onUpdateDay(safeDate, (prev) => ({
      ...prev,
      tasks: prev.tasks.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t)),
    }));
  };

  const toggleTop3 = (id: string) => {
    const target = tasks.find((t) => t.id === id);
    if (!target) return;
    if (!target.isTop3 && top3Tasks.length >= 3) {
      showToast("You already have 3 tasks in Today's Top 3");
      return;
    }
    onUpdateDay(safeDate, (prev) => ({
      ...prev,
      tasks: prev.tasks.map((t) => (t.id === id ? { ...t, isTop3: !t.isTop3 } : t)),
    }));
  };

  const deleteTask = (id: string) => {
    onUpdateDay(safeDate, (prev) => ({
      ...prev,
      tasks: prev.tasks.filter((t) => t.id !== id),
    }));
  };

  const saveEdit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingTask || !editingTask.title.trim()) return;
    onUpdateDay(safeDate, (prev) => ({
      ...prev,
      tasks: prev.tasks.map((t) =>
        t.id === editingTask.id
          ? { ...editingTask, title: editingTask.title.trim(), description: editingTask.description.trim() }
          : t
      ),
    }));
    setEditingTask(null);
  };

  const openCarryForward = (ids: string[]) => {
    setCarryTaskIds(ids);
    setCarryTargetDate(tomorrow === safeDate ? '2027-12-31' : tomorrow);
  };

  const confirmCarryForward = () => {
    if (!carryTaskIds || !carryTaskIds.length) return;
    const dest = clamp2027(carryTargetDate);
    if (dest === safeDate) {
      showToast('Pick a different date to carry tasks forward');
      return;
    }
    onCarryForward(safeDate, dest, carryTaskIds);
    showToast(`Moved ${carryTaskIds.length} task${carryTaskIds.length > 1 ? 's' : ''} to ${formatReadableDate(dest).label}`);
    setCarryTaskIds(null);
  };

  return (
    <div>
      <PageHeader
        icon={<ListTodo className="h-9 w-9 text-forest" strokeWidth={2} />}
        title="Daily To-Do List"
        tamil={dateInfo.tamil}
        subtitle={`${dateInfo.dow}, ${dateInfo.label}${dateInfo.holiday ? ` · ★ ${dateInfo.holiday}` : ''}`}
      />

      {toastMsg && (
        <div
          role="status"
          className="scrap-card-soft mb-4 bg-butter px-4 py-2 font-hand text-sm font-bold text-ink"
        >
          {toastMsg}
        </div>
      )}

      {/* Date Navigation & History Toggle */}
      <div className="scrap-card-soft mb-5 flex flex-wrap items-center justify-between gap-3 bg-white p-3 sm:p-4">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            disabled={safeDate <= '2027-01-01'}
            onClick={() => onSelectDate(shiftDate2027(safeDate, -1))}
            aria-label="Previous day"
            className="flex h-9 w-9 items-center justify-center rounded-lg border-2 border-ink bg-paper-warm text-ink transition-colors hover:bg-butter disabled:opacity-35"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>

          <label className="relative flex items-center gap-2 rounded-lg border-2 border-ink bg-butter/40 px-3 py-1.5 font-ui text-xs font-semibold text-ink">
            <CalendarIcon className="h-4 w-4 text-forest" />
            <input
              type="date"
              min="2027-01-01"
              max="2027-12-31"
              value={safeDate}
              onChange={(e) => onSelectDate(clamp2027(e.target.value))}
              aria-label="Select 2027 date"
              className="bg-transparent font-ui text-xs font-semibold text-ink focus:outline-none"
            />
          </label>

          <button
            type="button"
            disabled={safeDate >= '2027-12-31'}
            onClick={() => onSelectDate(shiftDate2027(safeDate, 1))}
            aria-label="Next day"
            className="flex h-9 w-9 items-center justify-center rounded-lg border-2 border-ink bg-paper-warm text-ink transition-colors hover:bg-butter disabled:opacity-35"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>

        <button
          type="button"
          onClick={() => setShowHistory((v) => !v)}
          className={`inline-flex items-center gap-1.5 rounded-full border-2 border-ink px-3.5 py-1.5 font-ui text-xs font-semibold transition-colors ${
            showHistory ? 'bg-ink text-paper' : 'bg-sky-soft text-ink hover:bg-sky'
          }`}
        >
          <History className="h-3.5 w-3.5" />
          Task History ({historyEntries.length})
        </button>
      </div>

      {/* Task History Drawer */}
      {showHistory && (
        <div className="scrap-card-soft mb-5 bg-sky-soft/65 p-4">
          <div className="mb-2 flex items-center justify-between">
            <h2 className="font-hand text-base font-bold text-ink">Previous &amp; Saved Dates</h2>
            <button
              type="button"
              onClick={() => setShowHistory(false)}
              aria-label="Close history"
              className="rounded-full p-1 hover:bg-white"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
          {historyEntries.length === 0 ? (
            <p className="font-hand text-sm text-ink-soft">
              No other dates have saved tasks yet. Pick any date above to start planning!
            </p>
          ) : (
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
              {historyEntries.map((entry) => {
                const info = formatReadableDate(entry.dateKey);
                const pct = entry.total > 0 ? Math.round((entry.done / entry.total) * 100) : 0;
                return (
                  <button
                    key={entry.dateKey}
                    type="button"
                    onClick={() => {
                      onSelectDate(entry.dateKey);
                      setShowHistory(false);
                    }}
                    className="flex items-center justify-between rounded-lg border border-ink/35 bg-white px-3 py-2 text-left transition-colors hover:border-ink hover:bg-butter/40"
                  >
                    <div>
                      <div className="font-ui text-xs font-semibold text-ink">
                        {info.dow}, {info.label}
                      </div>
                      <div className="font-hand text-xs text-ink-muted">
                        {entry.done}/{entry.total} done{entry.hasNotes ? ' · review notes' : ''}
                      </div>
                    </div>
                    <span className="rounded-full border border-ink/25 bg-sage px-2 py-0.5 font-ui text-[11px] font-semibold text-ink tabular-nums">
                      {pct}%
                    </span>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* Daily Progress Bar */}
      <div className="scrap-card-soft mb-6 bg-sage/60 p-4">
        <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
          <span className="font-hand text-base font-bold text-ink">Daily progress</span>
          <div className="flex flex-wrap items-center gap-3 font-ui text-xs font-semibold text-ink tabular-nums">
            <span>{completedTasks.length} completed</span>
            <span className="text-ink-muted">·</span>
            <span>{pendingTasks.length} pending</span>
            <span className="text-ink-muted">·</span>
            <span className="text-forest">{progressPct}%</span>
          </div>
        </div>
        <div className="h-3.5 w-full overflow-hidden rounded-full border-2 border-ink bg-white">
          <div
            className="h-full bg-forest transition-[width] duration-200"
            style={{ width: `${progressPct}%` }}
          />
        </div>
      </div>

      {/* Today's Top 3 Priorities */}
      <div className="relative mb-6">
        <WashiTape variant="pink" className="absolute -top-3 left-10 h-4 w-24 -rotate-2" />
        <div className="scrap-card bg-butter p-4 sm:p-5">
          <div className="mb-3 flex items-center justify-between gap-2">
            <h2 className="flex items-center gap-2 font-display text-lg text-ink">
              <Star className="h-5 w-5 text-ink" fill="#F6D33D" strokeWidth={2} />
              Today&apos;s Top 3 Priorities
            </h2>
            <span className="font-ui text-xs font-semibold text-ink-soft tabular-nums">
              {top3Tasks.length} / 3 pinned
            </span>
          </div>

          {top3Tasks.length === 0 ? (
            <p className="rounded-lg border border-dashed border-ink/35 bg-white/70 px-3 py-3 font-hand text-sm text-ink-soft">
              Click the star on any task below (or check &ldquo;Top 3&rdquo; in Quick Add) to spotlight your 3 most important tasks for today.
            </p>
          ) : (
            <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
              {top3Tasks.map((task, idx) => (
                <div
                  key={task.id}
                  className={`flex flex-col justify-between rounded-xl border-2 border-ink bg-white p-3 shadow-scrap-sm ${
                    task.completed ? 'opacity-70' : ''
                  }`}
                >
                  <div className="flex items-start gap-2">
                    <button
                      type="button"
                      onClick={() => toggleComplete(task.id)}
                      aria-label={`Toggle Top ${idx + 1} task`}
                      className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded border-2 border-ink ${
                        task.completed ? 'bg-sage text-forest' : 'bg-white hover:bg-butter/60'
                      }`}
                    >
                      {task.completed && <Check className="h-3.5 w-3.5" strokeWidth={3} />}
                    </button>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-1">
                        <span className="font-ui text-[10px] font-semibold text-coral">
                          Priority #{idx + 1}
                        </span>
                        <button
                          type="button"
                          onClick={() => toggleTop3(task.id)}
                          aria-label="Remove from Top 3"
                          className="text-ink hover:text-coral"
                        >
                          <Star className="h-3.5 w-3.5" fill="#F6D33D" />
                        </button>
                      </div>
                      <div
                        className={`font-hand text-base font-bold leading-snug ${
                          task.completed ? 'text-ink-muted line-through' : 'text-ink'
                        }`}
                      >
                        {task.title}
                      </div>
                      {task.description && (
                        <p className="mt-0.5 line-clamp-2 font-hand text-xs text-ink-soft">
                          {task.description}
                        </p>
                      )}
                    </div>
                  </div>
                  <div className="mt-2 flex flex-wrap items-center gap-1.5">
                    <span
                      className="rounded-full border border-ink/25 px-2 py-0.5 font-ui text-[10px] font-medium text-ink"
                      style={{ backgroundColor: CATEGORY_COLORS[task.category] }}
                    >
                      {task.category}
                    </span>
                    <span className="font-ui text-[10px] text-ink-muted">{task.timeSlot}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Quick Add Form */}
      <form onSubmit={handleQuickAdd} className="scrap-card mb-6 bg-white p-4 sm:p-5">
        <div className="mb-3 flex items-center justify-between gap-2">
          <h2 className="font-hand text-base font-bold text-forest">Quick Add Task</h2>
          <label className="inline-flex cursor-pointer items-center gap-1.5 font-ui text-xs font-medium text-ink">
            <input
              type="checkbox"
              checked={isTop3}
              onChange={(e) => setIsTop3(e.target.checked)}
              className="h-4 w-4 accent-forest"
            />
            Pin to Top 3
          </label>
        </div>

        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Task title (e.g. Finish ML lab assignment)"
            aria-label="Task title"
            className="rounded-lg border-2 border-ink/30 bg-paper px-3 py-2 font-hand text-base text-ink placeholder:text-ink-muted/70 focus:border-ink focus:outline-none"
          />
          <input
            type="text"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Optional description or notes"
            aria-label="Task description"
            className="rounded-lg border-2 border-ink/30 bg-paper px-3 py-2 font-hand text-base text-ink placeholder:text-ink-muted/70 focus:border-ink focus:outline-none"
          />
        </div>

        <div className="mt-3 flex flex-wrap items-center gap-2">
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value as DailyTaskCategory)}
            aria-label="Task category"
            className="rounded-lg border border-ink/40 bg-paper-warm px-2.5 py-1.5 font-ui text-xs font-medium text-ink focus:border-ink focus:outline-none"
          >
            {DAILY_CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>

          <select
            value={priority}
            onChange={(e) => setPriority(e.target.value as DailyTaskPriority)}
            aria-label="Task priority"
            className="rounded-lg border border-ink/40 bg-paper-warm px-2.5 py-1.5 font-ui text-xs font-medium text-ink focus:border-ink focus:outline-none"
          >
            {PRIORITIES.map((p) => (
              <option key={p} value={p}>
                {p} Priority
              </option>
            ))}
          </select>

          <select
            value={timeSlot}
            onChange={(e) => setTimeSlot(e.target.value as DailyTimeSlot)}
            aria-label="Time slot"
            className="rounded-lg border border-ink/40 bg-paper-warm px-2.5 py-1.5 font-ui text-xs font-medium text-ink focus:border-ink focus:outline-none"
          >
            {TIME_SLOTS.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>

          <button
            type="submit"
            disabled={!title.trim()}
            className="scrap-card-soft ml-auto inline-flex items-center gap-1.5 bg-butter-bright px-4 py-1.5 font-ui text-xs font-semibold text-ink transition-transform hover:-translate-y-0.5 disabled:opacity-45"
          >
            <Plus className="h-4 w-4" />
            Add Task
          </button>
        </div>
      </form>

      {/* Filters + Bulk Carry Forward */}
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-1.5">
          {(['all', 'pending', 'completed'] as const).map((st) => (
            <button
              key={st}
              type="button"
              onClick={() => setStatusFilter(st)}
              className={`rounded-full border px-3 py-1 font-ui text-xs font-medium capitalize ${
                statusFilter === st
                  ? 'border-ink bg-ink text-paper'
                  : 'border-ink/25 bg-white text-ink-soft hover:border-ink'
              }`}
            >
              {st}
            </button>
          ))}

          <select
            value={slotFilter}
            onChange={(e) => setSlotFilter(e.target.value as 'all' | DailyTimeSlot)}
            aria-label="Filter by time slot"
            className="rounded-full border border-ink/25 bg-white px-3 py-1 font-ui text-xs text-ink-soft focus:border-ink focus:outline-none"
          >
            <option value="all">All times</option>
            {TIME_SLOTS.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>

          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value as 'all' | DailyTaskCategory)}
            aria-label="Filter by category"
            className="rounded-full border border-ink/25 bg-white px-3 py-1 font-ui text-xs text-ink-soft focus:border-ink focus:outline-none"
          >
            <option value="all">All categories</option>
            {DAILY_CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>

        {pendingTasks.length > 0 && (
          <button
            type="button"
            onClick={() => openCarryForward(pendingTasks.map((t) => t.id))}
            className="inline-flex items-center gap-1.5 rounded-full border border-ink bg-blush px-3 py-1 font-ui text-xs font-semibold text-ink hover:bg-pink/60"
          >
            Carry forward unfinished ({pendingTasks.length})
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        )}
      </div>

      {/* Time-grouped Task Lists */}
      <div className="space-y-5">
        {TIME_SLOTS.filter((slot) => slotFilter === 'all' || slotFilter === slot).map((slot) => {
          const slotTasks = filteredTasks.filter((t) => t.timeSlot === slot);
          return (
            <section key={slot} className="scrap-card-soft bg-white p-4">
              <div className="mb-3 flex items-center justify-between border-b border-dashed border-ink/20 pb-1.5">
                <h3 className="flex items-center gap-2 font-hand text-lg font-bold text-ink">
                  <Clock className="h-4 w-4 text-forest" />
                  {slot}
                </h3>
                <span className="font-ui text-xs text-ink-muted tabular-nums">
                  {slotTasks.filter((t) => t.completed).length}/{slotTasks.length} done
                </span>
              </div>

              {slotTasks.length === 0 ? (
                <p className="py-2 font-hand text-sm text-ink-muted">No tasks planned for {slot.toLowerCase()} yet.</p>
              ) : (
                <div className="space-y-2.5">
                  {slotTasks.map((task) => (
                    <div
                      key={task.id}
                      className={`flex flex-wrap items-start justify-between gap-3 rounded-xl border p-3 transition-colors ${
                        task.completed
                          ? 'border-ink/15 bg-paper-warm/70'
                          : task.isTop3
                          ? 'border-2 border-ink bg-butter/35'
                          : 'border-ink/25 bg-paper/50 hover:border-ink/50'
                      }`}
                    >
                      <div className="flex min-w-0 flex-1 items-start gap-2.5">
                        <button
                          type="button"
                          onClick={() => toggleComplete(task.id)}
                          aria-label={`Mark ${task.title} ${task.completed ? 'pending' : 'completed'}`}
                          className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded border-2 border-ink transition-colors ${
                            task.completed ? 'bg-sage text-forest' : 'bg-white hover:bg-butter/60'
                          }`}
                        >
                          {task.completed && <Check className="h-3.5 w-3.5" strokeWidth={3} />}
                        </button>

                        <div className="min-w-0 flex-1">
                          <div
                            className={`font-hand text-base font-bold leading-snug ${
                              task.completed ? 'text-ink-muted line-through' : 'text-ink'
                            }`}
                          >
                            {task.title}
                          </div>
                          {task.description && (
                            <p className="mt-0.5 font-hand text-sm text-ink-soft">{task.description}</p>
                          )}
                          <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
                            <span
                              className="rounded-full border border-ink/25 px-2 py-0.5 font-ui text-[10px] font-medium text-ink"
                              style={{ backgroundColor: CATEGORY_COLORS[task.category] }}
                            >
                              {task.category}
                            </span>
                            <span
                              className={`rounded-full border px-2 py-0.5 font-ui text-[10px] font-semibold ${PRIORITY_STYLES[task.priority]}`}
                            >
                              {task.priority}
                            </span>
                            <span className="font-ui text-[10px] text-ink-muted">
                              {task.completed ? 'Completed' : 'Pending'}
                            </span>
                            {task.carriedFrom && (
                              <span className="font-hand text-[11px] text-coral">
                                carried from {task.carriedFrom}
                              </span>
                            )}
                          </div>
                        </div>
                      </div>

                      <div className="flex shrink-0 items-center gap-1">
                        <button
                          type="button"
                          onClick={() => toggleTop3(task.id)}
                          title={task.isTop3 ? 'Remove from Top 3' : 'Pin to Top 3'}
                          aria-label={task.isTop3 ? 'Remove from Top 3' : 'Pin to Top 3'}
                          className="rounded-lg p-1.5 text-ink-soft hover:bg-butter"
                        >
                          <Star
                            className="h-4 w-4"
                            fill={task.isTop3 ? '#F6D33D' : 'transparent'}
                            color={task.isTop3 ? '#1A1D21' : '#6F726C'}
                          />
                        </button>
                        {!task.completed && (
                          <button
                            type="button"
                            onClick={() => openCarryForward([task.id])}
                            title="Carry forward to another date"
                            aria-label="Carry forward task"
                            className="rounded-lg p-1.5 text-ink-soft hover:bg-sky-soft hover:text-ink"
                          >
                            <ArrowRight className="h-4 w-4" />
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => setEditingTask(task)}
                          title="Edit task"
                          aria-label="Edit task"
                          className="rounded-lg p-1.5 text-ink-soft hover:bg-sage hover:text-ink"
                        >
                          <Edit3 className="h-4 w-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => deleteTask(task.id)}
                          title="Delete task"
                          aria-label="Delete task"
                          className="rounded-lg p-1.5 text-ink-soft hover:bg-pink/60 hover:text-ink"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </section>
          );
        })}
      </div>

      {/* Daily Review Card */}
      <div className="relative mt-6">
        <WashiTape variant="yellow" className="absolute -top-3 right-10 h-4 w-24 rotate-2" />
        <div className="scrap-card bg-blush/70 p-4 sm:p-5">
          <h2 className="mb-3 font-display text-lg text-ink">Daily Review</h2>
          <div className="mb-4 grid grid-cols-1 gap-4 md:grid-cols-2">
            <div className="rounded-xl border border-ink/20 bg-white p-3">
              <div className="mb-1.5 font-hand text-sm font-bold text-forest">
                Completed ({completedTasks.length})
              </div>
              {completedTasks.length === 0 ? (
                <p className="font-hand text-xs text-ink-muted">No completed tasks yet.</p>
              ) : (
                <ul className="space-y-1 font-hand text-sm text-ink">
                  {completedTasks.map((t) => (
                    <li key={t.id} className="flex items-center gap-1.5">
                      <Check className="h-3.5 w-3.5 shrink-0 text-forest" />
                      <span className="truncate">{t.title}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div className="rounded-xl border border-ink/20 bg-white p-3">
              <div className="mb-1.5 font-hand text-sm font-bold text-coral">
                Pending ({pendingTasks.length})
              </div>
              {pendingTasks.length === 0 ? (
                <p className="font-hand text-xs text-ink-muted">All tasks finished for today!</p>
              ) : (
                <ul className="space-y-1 font-hand text-sm text-ink">
                  {pendingTasks.map((t) => (
                    <li key={t.id} className="flex items-center justify-between gap-2">
                      <span className="truncate">• {t.title}</span>
                      <span className="shrink-0 font-ui text-[10px] text-ink-muted">{t.timeSlot}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>

          <label htmlFor={`daily-review-${safeDate}`} className="block font-hand text-sm font-bold text-ink">
            review notes &amp; reflections
          </label>
          <textarea
            id={`daily-review-${safeDate}`}
            rows={4}
            value={dayState.reviewNotes}
            onChange={(e) =>
              onUpdateDay(safeDate, (prev) => ({
                ...prev,
                reviewNotes: e.target.value,
              }))
            }
            placeholder="What went well today? What should roll over to tomorrow?"
            className="ruled-paper mt-1 w-full resize-none bg-transparent font-hand text-base text-ink focus:outline-none"
          />
        </div>
      </div>

      {/* Edit Task Modal */}
      {editingTask && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink/40 p-4"
          onClick={() => setEditingTask(null)}
        >
          <form
            onSubmit={saveEdit}
            onClick={(e) => e.stopPropagation()}
            className="scrap-card w-full max-w-md bg-white p-5"
          >
            <div className="mb-3 flex items-center justify-between border-b border-dashed border-ink/25 pb-2">
              <h3 className="font-display text-lg text-ink">Edit Task</h3>
              <button
                type="button"
                aria-label="Close edit modal"
                onClick={() => setEditingTask(null)}
                className="rounded-full p-1 hover:bg-pink/40"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="space-y-3">
              <input
                type="text"
                autoFocus
                value={editingTask.title}
                onChange={(e) => setEditingTask({ ...editingTask, title: e.target.value })}
                placeholder="Task title"
                className="w-full rounded-lg border-2 border-ink/30 bg-paper px-3 py-2 font-hand text-base focus:border-ink focus:outline-none"
              />
              <textarea
                rows={3}
                value={editingTask.description}
                onChange={(e) => setEditingTask({ ...editingTask, description: e.target.value })}
                placeholder="Description or notes"
                className="w-full rounded-lg border-2 border-ink/30 bg-paper px-3 py-2 font-hand text-sm focus:border-ink focus:outline-none"
              />
              <div className="grid grid-cols-3 gap-2">
                <select
                  value={editingTask.category}
                  onChange={(e) =>
                    setEditingTask({ ...editingTask, category: e.target.value as DailyTaskCategory })
                  }
                  className="rounded-lg border border-ink/35 bg-paper-warm px-2 py-1.5 font-ui text-xs"
                >
                  {DAILY_CATEGORIES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
                <select
                  value={editingTask.priority}
                  onChange={(e) =>
                    setEditingTask({ ...editingTask, priority: e.target.value as DailyTaskPriority })
                  }
                  className="rounded-lg border border-ink/35 bg-paper-warm px-2 py-1.5 font-ui text-xs"
                >
                  {PRIORITIES.map((p) => (
                    <option key={p} value={p}>
                      {p}
                    </option>
                  ))}
                </select>
                <select
                  value={editingTask.timeSlot}
                  onChange={(e) =>
                    setEditingTask({ ...editingTask, timeSlot: e.target.value as DailyTimeSlot })
                  }
                  className="rounded-lg border border-ink/35 bg-paper-warm px-2 py-1.5 font-ui text-xs"
                >
                  {TIME_SLOTS.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <div className="mt-4 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setEditingTask(null)}
                className="rounded-lg border border-ink/30 bg-white px-3 py-1.5 font-ui text-xs text-ink-soft"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="scrap-card-soft bg-butter-bright px-4 py-1.5 font-ui text-xs font-semibold text-ink"
              >
                Save Changes
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Carry Forward Modal */}
      {carryTaskIds && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink/40 p-4"
          onClick={() => setCarryTaskIds(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="scrap-card w-full max-w-sm bg-white p-5"
          >
            <h3 className="font-display text-lg text-ink">Carry Forward</h3>
            <p className="mt-1 font-hand text-sm text-ink-soft">
              Move {carryTaskIds.length} unfinished task{carryTaskIds.length > 1 ? 's' : ''} to:
            </p>
            <input
              type="date"
              min="2027-01-01"
              max="2027-12-31"
              value={carryTargetDate}
              onChange={(e) => setCarryTargetDate(clamp2027(e.target.value))}
              aria-label="Target date for carried forward tasks"
              className="mt-3 w-full rounded-lg border-2 border-ink bg-butter/30 px-3 py-2 font-ui text-sm font-semibold text-ink focus:outline-none"
            />
            <div className="mt-4 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setCarryTaskIds(null)}
                className="rounded-lg border border-ink/30 bg-white px-3 py-1.5 font-ui text-xs text-ink-soft"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={confirmCarryForward}
                className="scrap-card-soft bg-sage px-4 py-1.5 font-ui text-xs font-semibold text-ink"
              >
                Move Tasks
              </button>
            </div>
          </div>
        </div>
      )}

      <PageFooter rightLabel={`daily to-do · ${safeDate}`} />
    </div>
  );
};
