import { useCallback, useEffect, useRef, useState } from 'react';
import { DEFAULT_HABITS, MONTHS } from '../data/months';
import { supabase } from '../lib/supabase';
import type {
  DailyTaskItem,
  DailyTodoDayState,
  DayEntry,
  MonthDataState,
  PlannerState,
  WeekEntry,
} from '../types';

const GUEST_STORAGE_KEY = 'cinema-planner-2027-v1';

function storageKeyForUser(userId: string | null): string {
  return userId ? `${GUEST_STORAGE_KEY}::user::${userId}` : GUEST_STORAGE_KEY;
}

function pendingSyncKeyForUser(userId: string): string {
  return `${GUEST_STORAGE_KEY}::pending::${userId}`;
}

function hasPendingSync(userId: string): boolean {
  try {
    return localStorage.getItem(pendingSyncKeyForUser(userId)) === '1';
  } catch {
    return false;
  }
}

function setPendingSync(userId: string, pending: boolean) {
  try {
    if (pending) {
      localStorage.setItem(pendingSyncKeyForUser(userId), '1');
    } else {
      localStorage.removeItem(pendingSyncKeyForUser(userId));
    }
  } catch {
    // ignore storage quota errors
  }
}

export function createEmptyDay(): DayEntry {
  return {
    todos: Array.from({ length: 5 }, (_, i) => ({
      id: `t-${i}-${Date.now()}`,
      text: '',
      done: false,
    })),
    schedule: '',
    healthy: 0,
    productive: 0,
    habits: 0,
    mood: 0,
    water: 0,
    allDone: null,
  };
}

export function createEmptyWeek(): WeekEntry {
  return {
    days: {},
    weekendWrap: '',
  };
}

export function createEmptyDailyTodoDay(): DailyTodoDayState {
  return {
    tasks: [],
    reviewNotes: '',
  };
}

function createInitialMonthState(monthIndex: number): MonthDataState {
  return {
    mainPlot: '',
    keyScenes: '',
    budget: '',
    calendarNotes: {},
    bigTarget: '',
    bigProgress: 0,
    targets: Array.from({ length: 7 }, (_, i) => ({
      id: `m${monthIndex}-tg-${i}`,
      text: '',
      deadline: '',
      status: 'not_yet',
    })),
    monthlyTodos: Array.from({ length: 9 }, (_, i) => ({
      id: `m${monthIndex}-td-${i}`,
      text: '',
      done: false,
    })),
    healthTarget: '',
    healthProgress: 0,
    moneyTarget: '',
    moneyProgress: 0,
    learningTarget: '',
    learningProgress: 0,
    habits: DEFAULT_HABITS.map((name, i) => ({
      id: `m${monthIndex}-hb-${i}`,
      name,
      days: {},
      rating: 0,
    })),
    weeklyCheckin: Array.from({ length: 5 }, () => ({
      healthy: 0,
      productive: 0,
      mood: 0,
    })),
    monthHealthy: 0,
    monthProductive: 0,
    streakReward: '',
    habitNotes: '',
    wrap: {
      moneySaved: '',
      heroMoments: '',
      plotTwists: '',
      didntFinish: '',
      sequel: '',
      rating: 0,
      song: '',
      movie: '',
      bestDay: '',
      people: '',
    },
    diary: {
      date: '',
      mood: 0,
      threeWords: '',
      grateful: ['', '', ''],
      entry: '',
    },
    notebook: {
      notes: '',
    },
  };
}

export function createInitialState(): PlannerState {
  const visionAccents = [
    '#A8D5E4', '#FAE9A0', '#F2C6DC',
    '#CFE7D3', '#F7ECE7', '#A8D5E4',
    '#FAE9A0', '#CFE7D3', '#F2C6DC',
  ];

  const months: Record<number, MonthDataState> = {};
  for (const m of MONTHS) {
    months[m.index] = createInitialMonthState(m.index);
  }

  return {
    cover: {
      productionTitle: 'My Life · The Movie',
      directorName: '',
      roll: '2027',
    },
    visionBoard: Array.from({ length: 9 }, (_, i) => ({
      id: i + 1,
      caption: '',
      accent: visionAccents[i],
    })),
    script2027: {
      logline: '',
      act1Health: '',
      act2Career: '',
      act3Money: '',
      climaxJoy: '',
    },
    bigGoals: Array.from({ length: 12 }, (_, i) => ({
      id: i + 1,
      goal: '',
      why: '',
      q1: false,
      q2: false,
      q3: false,
      q4: false,
      done: false,
    })),
    habitsToStart: '',
    habitsToQuit: '',
    bucket27: Array.from({ length: 27 }, (_, i) => ({
      id: i + 1,
      text: '',
      done: false,
    })),
    months,
    weeks: {},
    wrap2027: {
      credits: '',
      biggestWin: '',
      nextChapter: '',
    },
  };
}

function mergeWithInitial(parsed: Partial<PlannerState> | null | undefined): PlannerState {
  const base = createInitialState();
  if (!parsed || typeof parsed !== 'object') return base;
  return {
    ...base,
    ...parsed,
    cover: { ...base.cover, ...(parsed.cover || {}) },
    script2027: { ...base.script2027, ...(parsed.script2027 || {}) },
    wrap2027: { ...base.wrap2027, ...(parsed.wrap2027 || {}) },
    months: {
      ...base.months,
      ...(parsed.months || {}),
    },
    weeks: parsed.weeks || {},
    dailyTodos: parsed.dailyTodos || {},
  };
}

function loadStateForKey(key: string): PlannerState {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return createInitialState();
    return mergeWithInitial(JSON.parse(raw) as Partial<PlannerState>);
  } catch {
    return createInitialState();
  }
}

export function hasLocalGuestData(): boolean {
  try {
    const raw = localStorage.getItem(GUEST_STORAGE_KEY);
    if (!raw) return false;
    const parsed = JSON.parse(raw) as Partial<PlannerState>;
    const hasName = Boolean(parsed.cover?.directorName?.trim());
    const hasTodos = Boolean(
      parsed.dailyTodos &&
        Object.values(parsed.dailyTodos).some((d) => d.tasks.length > 0 || d.reviewNotes.trim().length > 0)
    );
    const hasGoals = Boolean(parsed.bigGoals && parsed.bigGoals.some((g) => g.goal.trim().length > 0));
    const hasBucket = Boolean(parsed.bucket27 && parsed.bucket27.some((b) => b.text.trim().length > 0));
    return hasName || hasTodos || hasGoals || hasBucket;
  } catch {
    return false;
  }
}

export function usePlannerStore(userId: string | null, displayName?: string) {
  const activeKey = storageKeyForUser(userId);
  const [state, setState] = useState<PlannerState>(() => loadStateForKey(activeKey));
  const [saveNotice, setSaveNotice] = useState<'idle' | 'saving' | 'saved' | 'offline' | 'error'>('idle');
  const [cloudLoading, setCloudLoading] = useState(false);
  const skipNextSaveRef = useRef(true);
  const cloudVerifiedRef = useRef(false);
  const loadedUserRef = useRef<string | null | undefined>(undefined);
  const latestStateRef = useRef<PlannerState>(state);
  latestStateRef.current = state;

  const pushStateToCloud = useCallback(async (uid: string, nextState: PlannerState): Promise<boolean> => {
    if (!supabase) return false;
    if (typeof navigator !== 'undefined' && !navigator.onLine) {
      setPendingSync(uid, true);
      if (loadedUserRef.current === uid) setSaveNotice('offline');
      return false;
    }
    try {
      const { error } = await supabase.from('cinema_planner_states').upsert({
        user_id: uid,
        state: nextState,
        updated_at: new Date().toISOString(),
      });
      if (error) throw error;
      setPendingSync(uid, false);
      if (loadedUserRef.current === uid) setSaveNotice('saved');
      return true;
    } catch {
      setPendingSync(uid, true);
      if (loadedUserRef.current === uid) {
        setSaveNotice(typeof navigator !== 'undefined' && !navigator.onLine ? 'offline' : 'error');
      }
      return false;
    }
  }, []);

  const loadFromCloud = useCallback(
    async (uid: string, name?: string) => {
      if (!supabase) return;
      const userCacheKey = storageKeyForUser(uid);
      const isPending = hasPendingSync(uid);

      try {
        // If this device has queued offline edits for this exact account, flush them first
        if (isPending) {
          const queuedLocal = loadStateForKey(userCacheKey);
          const flushed = await pushStateToCloud(uid, queuedLocal);
          if (flushed) {
            cloudVerifiedRef.current = true;
            return;
          }
        }

        const { data, error } = await supabase
          .from('cinema_planner_states')
          .select('state')
          .eq('user_id', uid)
          .maybeSingle();

        if (loadedUserRef.current !== uid) return;
        if (error) throw error;

        if (data?.state) {
          // Existing cloud data found: ALWAYS load automatically, never overwrite with blank
          const cloudState = mergeWithInitial(data.state as Partial<PlannerState>);
          skipNextSaveRef.current = true;
          cloudVerifiedRef.current = true;
          setState(cloudState);
          try {
            localStorage.setItem(userCacheKey, JSON.stringify(cloudState));
          } catch {
            // ignore quota errors
          }
          setPendingSync(uid, false);
          setSaveNotice('saved');
        } else {
          // Brand new account with zero cloud row: initialize fresh private planner
          const fresh = createInitialState();
          if (name?.trim()) {
            fresh.cover.directorName = name.trim();
          }
          skipNextSaveRef.current = true;
          setState(fresh);
          const created = await pushStateToCloud(uid, fresh);
          if (created) {
            cloudVerifiedRef.current = true;
            try {
              localStorage.setItem(userCacheKey, JSON.stringify(fresh));
            } catch {
              // ignore
            }
          }
        }
      } catch {
        if (loadedUserRef.current === uid) {
          setSaveNotice(typeof navigator !== 'undefined' && !navigator.onLine ? 'offline' : 'error');
        }
      }
    },
    [pushStateToCloud]
  );

  // Switch active user cleanly — load ONLY that user's private state from Supabase RLS
  useEffect(() => {
    let cancelled = false;
    skipNextSaveRef.current = true;
    cloudVerifiedRef.current = false;
    loadedUserRef.current = userId;

    if (!userId || !supabase) {
      setState(loadStateForKey(GUEST_STORAGE_KEY));
      setSaveNotice('idle');
      setCloudLoading(false);
      return;
    }

    const userCacheKey = storageKeyForUser(userId);
    const cached = loadStateForKey(userCacheKey);
    setState(cached);
    setCloudLoading(true);
    setSaveNotice('saving');

    loadFromCloud(userId, displayName).finally(() => {
      if (!cancelled) {
        setCloudLoading(false);
      }
    });

    return () => {
      cancelled = true;
    };
  }, [userId, displayName, loadFromCloud]);

  // Automatically flush queued offline edits when internet returns, and refresh on tab focus
  useEffect(() => {
    if (!userId || !supabase) return;

    const handleOnline = () => {
      if (hasPendingSync(userId)) {
        setSaveNotice('saving');
        pushStateToCloud(userId, latestStateRef.current).then((ok) => {
          if (ok) cloudVerifiedRef.current = true;
        });
      } else if (!cloudVerifiedRef.current) {
        loadFromCloud(userId, displayName);
      }
    };

    const handleVisibilityChange = () => {
      if (document.visibilityState === 'hidden') {
        if (hasPendingSync(userId) && typeof navigator !== 'undefined' && navigator.onLine) {
          pushStateToCloud(userId, latestStateRef.current);
        }
      } else if (document.visibilityState === 'visible') {
        if (!hasPendingSync(userId)) {
          loadFromCloud(userId, displayName);
        }
      }
    };

    window.addEventListener('online', handleOnline);
    document.addEventListener('visibilitychange', handleVisibilityChange);
    return () => {
      window.removeEventListener('online', handleOnline);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, [userId, displayName, pushStateToCloud, loadFromCloud]);

  // Debounced auto-save to scoped LocalStorage cache + Supabase RLS cloud table
  useEffect(() => {
    if (skipNextSaveRef.current) {
      skipNextSaveRef.current = false;
      return;
    }
    if (cloudLoading) return;

    const currentUser = userId;
    const targetKey = storageKeyForUser(currentUser);
    setSaveNotice('saving');

    const timeout = window.setTimeout(async () => {
      try {
        localStorage.setItem(targetKey, JSON.stringify(state));
      } catch {
        // ignore local quota error, still attempt cloud save
      }

      if (currentUser && supabase) {
        // Mark pending before network request so disconnects never lose data
        setPendingSync(currentUser, true);
        if (!cloudVerifiedRef.current && !(typeof navigator !== 'undefined' && !navigator.onLine)) {
          // Avoid overwriting existing cloud data if initial load never succeeded
          const { data } = await supabase
            .from('cinema_planner_states')
            .select('user_id')
            .eq('user_id', currentUser)
            .maybeSingle();
          if (data) {
            cloudVerifiedRef.current = true;
          }
        }
        const ok = await pushStateToCloud(currentUser, state);
        if (ok) {
          cloudVerifiedRef.current = true;
        }
      } else {
        setSaveNotice('saved');
      }
    }, 350);

    return () => window.clearTimeout(timeout);
  }, [state, userId, cloudLoading, pushStateToCloud]);

  const updateMonth = useCallback(
    (monthIndex: number, updater: (prev: MonthDataState) => MonthDataState) => {
      setState((prev) => ({
        ...prev,
        months: {
          ...prev.months,
          [monthIndex]: updater(prev.months[monthIndex]),
        },
      }));
    },
    []
  );

  const updateDay = useCallback(
    (weekHeader: string, dayKey: string, updater: (prev: DayEntry) => DayEntry) => {
      setState((prev) => {
        const week = prev.weeks[weekHeader] || createEmptyWeek();
        const day = week.days[dayKey] || createEmptyDay();
        return {
          ...prev,
          weeks: {
            ...prev.weeks,
            [weekHeader]: {
              ...week,
              days: {
                ...week.days,
                [dayKey]: updater(day),
              },
            },
          },
        };
      });
    },
    []
  );

  const updateWeekWrap = useCallback((weekHeader: string, weekendWrap: string) => {
    setState((prev) => {
      const week = prev.weeks[weekHeader] || createEmptyWeek();
      return {
        ...prev,
        weeks: {
          ...prev.weeks,
          [weekHeader]: { ...week, weekendWrap },
        },
      };
    });
  }, []);

  const updateDailyTodoDay = useCallback(
    (dateKey: string, updater: (prev: DailyTodoDayState) => DailyTodoDayState) => {
      setState((prev) => {
        const current = prev.dailyTodos?.[dateKey] || createEmptyDailyTodoDay();
        return {
          ...prev,
          dailyTodos: {
            ...(prev.dailyTodos || {}),
            [dateKey]: updater(current),
          },
        };
      });
    },
    []
  );

  const carryForwardDailyTasks = useCallback(
    (fromDate: string, toDate: string, taskIds: string[]) => {
      if (!taskIds.length || fromDate === toDate) return;
      setState((prev) => {
        const allTodos = prev.dailyTodos || {};
        const source = allTodos[fromDate] || createEmptyDailyTodoDay();
        const target = allTodos[toDate] || createEmptyDailyTodoDay();
        const idSet = new Set(taskIds);
        const moving = source.tasks
          .filter((t) => idSet.has(t.id))
          .map((t): DailyTaskItem => ({
            ...t,
            id: `dt-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
            completed: false,
            isTop3: false,
            carriedFrom: fromDate,
          }));
        if (!moving.length) return prev;
        return {
          ...prev,
          dailyTodos: {
            ...allTodos,
            [fromDate]: {
              ...source,
              tasks: source.tasks.filter((t) => !idSet.has(t.id)),
            },
            [toDate]: {
              ...target,
              tasks: [...target.tasks, ...moving],
            },
          },
        };
      });
    },
    []
  );

  const exportBackup = useCallback(() => {
    const blob = new Blob([JSON.stringify(state, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'cinema-planner-2027-backup.json';
    a.click();
    URL.revokeObjectURL(url);
  }, [state]);

  const importBackup = useCallback((file: File) => {
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result)) as PlannerState;
        if (parsed && typeof parsed === 'object' && parsed.months) {
          setState(parsed);
        }
      } catch {
        setSaveNotice('error');
      }
    };
    reader.readAsText(file);
  }, []);

  const importLocalGuestData = useCallback(() => {
    const guest = loadStateForKey(GUEST_STORAGE_KEY);
    setState(guest);
  }, []);

  const resetAll = useCallback(() => {
    const fresh = createInitialState();
    setState(fresh);
    try {
      localStorage.removeItem(storageKeyForUser(userId));
    } catch {
      // ignore
    }
  }, [userId]);

  return {
    state,
    setState,
    updateMonth,
    updateDay,
    updateWeekWrap,
    updateDailyTodoDay,
    carryForwardDailyTasks,
    exportBackup,
    importBackup,
    importLocalGuestData,
    resetAll,
    saveNotice,
    cloudLoading,
  };
}
