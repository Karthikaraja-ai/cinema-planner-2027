import React, { useEffect, useRef, useState } from 'react';
import type { User } from '@supabase/supabase-js';
import {
  BookOpen,
  Calendar,
  CalendarDays,
  CheckCircle2,
  Clapperboard,
  Download,
  Film,
  Heart,
  Image,
  ListChecks,
  ListTodo,
  LogIn,
  LogOut,
  Menu,
  NotebookPen,
  Printer,
  RotateCcw,
  Sparkles,
  Target,
  Upload,
  UserCircle2,
  X,
} from 'lucide-react';
import { AuthModal, type AuthMode } from './components/AuthModal';
import { MONTHS } from './data/months';
import { hasLocalGuestData, usePlannerStore } from './hooks/usePlannerStore';
import { isSupabaseConfigured, supabase } from './lib/supabase';
import type { MonthTab, PlannerRoute } from './types';
import { BigGoalsView } from './views/BigGoalsView';
import { Bucket27View } from './views/Bucket27View';
import { CoverView } from './views/CoverView';
import { DailyTodoView } from './views/DailyTodoView';
import { DearDiaryView } from './views/DearDiaryView';
import { DirectorsNotebookView } from './views/DirectorsNotebookView';
import { HabitTrackerView } from './views/HabitTrackerView';
import { MonthCalendarView } from './views/MonthCalendarView';
import { MonthChapterView } from './views/MonthChapterView';
import { MonthReviewView } from './views/MonthReviewView';
import { MonthTargetsView } from './views/MonthTargetsView';
import { ScriptView } from './views/ScriptView';
import { VisionBoardView } from './views/VisionBoardView';
import { WeeklySpreadView } from './views/WeeklySpreadView';
import { WrapView } from './views/WrapView';
import { YearGlanceView } from './views/YearGlanceView';

const MONTH_TABS: { id: MonthTab; label: string; icon: React.ReactNode }[] = [
  { id: 'chapter', label: 'Chapter', icon: <Clapperboard className="h-3.5 w-3.5" /> },
  { id: 'calendar', label: 'Calendar', icon: <Calendar className="h-3.5 w-3.5" /> },
  { id: 'targets', label: 'Targets', icon: <Target className="h-3.5 w-3.5" /> },
  { id: 'weekly', label: 'Weekly', icon: <CalendarDays className="h-3.5 w-3.5" /> },
  { id: 'habits', label: 'Habits', icon: <CheckCircle2 className="h-3.5 w-3.5" /> },
  { id: 'review', label: 'Wrap', icon: <Film className="h-3.5 w-3.5" /> },
  { id: 'diary', label: 'Diary', icon: <Heart className="h-3.5 w-3.5" /> },
  { id: 'notebook', label: 'Notebook', icon: <NotebookPen className="h-3.5 w-3.5" /> },
];

export default function App() {
  const [user, setUser] = useState<User | null>(null);
  const [authModalMode, setAuthModalMode] = useState<AuthMode | null>(null);
  const [authNotice, setAuthNotice] = useState<string | null>(null);
  const [showImportLocal, setShowImportLocal] = useState(false);

  useEffect(() => {
    if (!supabase) return;
    supabase.auth.getSession().then(({ data }) => {
      setUser(data.session?.user ?? null);
    });
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((event, session) => {
      setUser(session?.user ?? null);
      if (event === 'PASSWORD_RECOVERY') {
        setAuthModalMode('reset');
      }
      if (event === 'SIGNED_IN' && session?.user && hasLocalGuestData()) {
        setShowImportLocal(true);
      }
      if (event === 'SIGNED_OUT') {
        setShowImportLocal(false);
      }
    });
    return () => subscription.unsubscribe();
  }, []);

  const userDisplayName =
    (user?.user_metadata?.display_name as string | undefined) ||
    user?.email?.split('@')[0] ||
    '';

  const {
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
  } = usePlannerStore(user?.id ?? null, userDisplayName);

  const showAuthToast = (msg: string) => {
    setAuthNotice(msg);
    window.setTimeout(() => setAuthNotice(null), 3600);
  };

  const handleSignOut = async () => {
    if (!supabase) return;
    await supabase.auth.signOut();
    setRoute({ view: 'cover' });
    showAuthToast('Signed out. Your cloud planner is safely stored.');
  };

  const [route, setRoute] = useState<PlannerRoute>({ view: 'cover' });
  const [dailyTodoDate, setDailyTodoDate] = useState<string>('2027-01-01');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const openDailyTodo = (dateStr?: string) => {
    const target = dateStr && /^\d{4}-\d{2}-\d{2}$/.test(dateStr) ? dateStr : dailyTodoDate;
    setDailyTodoDate(target);
    navigate({ view: 'dailyTodo', date: target });
  };
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const navigate = (next: PlannerRoute) => {
    setRoute(next);
    setSidebarOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const activeMonthMeta = route.view === 'month' ? MONTHS[route.month - 1] : null;
  const activeMonthState = route.view === 'month' ? state.months[route.month] : null;

  const frontItems: { id: PlannerRoute['view']; label: string; icon: React.ReactNode }[] = [
    { id: 'cover', label: 'Cover', icon: <Clapperboard className="h-4 w-4" /> },
    { id: 'vision', label: 'Vision Board', icon: <Image className="h-4 w-4" /> },
    { id: 'year', label: '2027 Calendar', icon: <CalendarDays className="h-4 w-4" /> },
    { id: 'script', label: 'The 2027 Script', icon: <BookOpen className="h-4 w-4" /> },
    { id: 'goals', label: 'Big Goals 2027', icon: <Target className="h-4 w-4" /> },
    { id: 'bucket', label: '27 for 2027', icon: <ListChecks className="h-4 w-4" /> },
    { id: 'dailyTodo', label: 'Daily To-Do List', icon: <ListTodo className="h-4 w-4" /> },
  ];

  const handleReset = () => {
    if (window.confirm('Reset all Cinema Planner 2027 entries? Export a backup first if you want to keep your data.')) {
      resetAll();
      navigate({ view: 'cover' });
    }
  };

  const sidebarContent = (
    <div className="flex h-full flex-col">
      {/* Brand Header */}
      <button
        type="button"
        onClick={() => navigate({ view: 'cover' })}
        className="flex items-center gap-2.5 border-b-2 border-dashed border-ink/20 px-4 py-4 text-left hover:bg-butter/40"
      >
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border-2 border-ink bg-butter-bright shadow-scrap-sm">
          <Film className="h-5 w-5 text-ink" />
        </div>
        <div className="leading-tight">
          <div className="font-display text-sm text-ink">Cinema Planner</div>
          <div className="font-tamil text-[11px] font-semibold text-forest">2027 · திரைக்கதை</div>
        </div>
      </button>

      {/* Scrollable Nav */}
      <div className="flex-1 overflow-y-auto px-3 py-3">
        <div className="mb-1.5 px-2 font-ui text-[11px] font-semibold text-ink-muted">Front matter</div>
        <nav className="space-y-1">
          {frontItems.map((item) => {
            const active = route.view === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => navigate({ view: item.id } as PlannerRoute)}
                className={`flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 font-ui text-xs font-medium transition-colors ${
                  active
                    ? 'border border-ink bg-butter font-semibold text-ink shadow-scrap-sm'
                    : 'border border-transparent text-ink-soft hover:bg-paper-warm hover:text-ink'
                }`}
              >
                {item.icon}
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="mb-1.5 mt-4 px-2 font-ui text-[11px] font-semibold text-ink-muted">
          12 Chapters
        </div>
        <nav className="space-y-1">
          {MONTHS.map((m) => {
            const active = route.view === 'month' && route.month === m.index;
            return (
              <button
                key={m.index}
                type="button"
                onClick={() =>
                  navigate({
                    view: 'month',
                    month: m.index,
                    tab: route.view === 'month' ? route.tab : 'chapter',
                  })
                }
                className={`flex w-full items-center justify-between rounded-lg px-2.5 py-1.5 font-ui text-xs transition-colors ${
                  active
                    ? 'border border-ink font-semibold text-ink shadow-scrap-sm'
                    : 'border border-transparent text-ink-soft hover:bg-paper-warm hover:text-ink'
                }`}
                style={active ? { backgroundColor: m.bgColor } : undefined}
              >
                <span className="flex items-center gap-2">
                  <span
                    className="h-2.5 w-2.5 rounded-full border border-ink/70"
                    style={{ backgroundColor: m.bgColor }}
                  />
                  <span>{m.name}</span>
                </span>
                <span className="font-tamil text-[10px] text-ink-muted">{m.chapter}</span>
              </button>
            );
          })}
        </nav>

        <div className="mt-4 border-t border-dashed border-ink/20 pt-3">
          <button
            type="button"
            onClick={() => navigate({ view: 'wrap' })}
            className={`flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 font-ui text-xs font-medium transition-colors ${
              route.view === 'wrap'
                ? 'border border-ink bg-pink font-semibold text-ink shadow-scrap-sm'
                : 'border border-transparent text-ink-soft hover:bg-pink/35 hover:text-ink'
            }`}
          >
            <Sparkles className="h-4 w-4" />
            <span>That's a Wrap!</span>
          </button>
        </div>
      </div>

      {/* Bottom Account & Storage Controls */}
      <div className="border-t-2 border-dashed border-ink/20 p-3">
        {isSupabaseConfigured && (
          <div className="mb-2.5 rounded-lg border border-ink/25 bg-white p-2">
            {user ? (
              <div>
                <div className="flex items-center gap-1.5">
                  <UserCircle2 className="h-4 w-4 shrink-0 text-forest" />
                  <span className="truncate font-ui text-[11px] font-semibold text-ink">
                    {userDisplayName}
                  </span>
                </div>
                <div className="truncate pl-5 font-hand text-[10px] text-ink-muted">
                  {user.email}
                </div>
                <button
                  type="button"
                  onClick={handleSignOut}
                  className="mt-1.5 flex w-full items-center justify-center gap-1 rounded border border-ink/25 bg-paper-warm py-1 font-ui text-[10px] font-medium text-ink hover:bg-pink/40"
                >
                  <LogOut className="h-3 w-3" />
                  Sign out
                </button>
              </div>
            ) : (
              <div className="space-y-1.5">
                <button
                  type="button"
                  onClick={() => {
                    setSidebarOpen(false);
                    setAuthModalMode('login');
                  }}
                  className="flex w-full items-center justify-center gap-1.5 rounded border border-ink bg-butter-bright py-1.5 font-ui text-[11px] font-semibold text-ink shadow-scrap-sm hover:bg-butter"
                >
                  <LogIn className="h-3.5 w-3.5" />
                  Sign in / Sign up
                </button>
              </div>
            )}
          </div>
        )}

        <div className="mb-2 flex items-center justify-between px-1 font-ui text-[11px] text-ink-muted">
          <span>{user ? 'Cloud Sync' : 'LocalStorage'}</span>
          <span className={saveNotice === 'error' ? 'text-coral' : 'text-forest'}>
            {cloudLoading
              ? 'Loading…'
              : saveNotice === 'error'
              ? 'Sync issue'
              : saveNotice === 'saving'
              ? 'Saving…'
              : saveNotice === 'saved'
              ? 'Saved ✓'
              : 'Ready'}
          </span>
        </div>
        <div className="grid grid-cols-3 gap-1.5">
          <button
            type="button"
            title="Export JSON backup"
            onClick={exportBackup}
            className="flex flex-col items-center gap-0.5 rounded-lg border border-ink/25 bg-white py-1.5 font-ui text-[10px] text-ink hover:bg-butter/50"
          >
            <Download className="h-3.5 w-3.5" />
            Export
          </button>
          <button
            type="button"
            title="Import JSON backup"
            onClick={() => fileInputRef.current?.click()}
            className="flex flex-col items-center gap-0.5 rounded-lg border border-ink/25 bg-white py-1.5 font-ui text-[10px] text-ink hover:bg-sky-soft"
          >
            <Upload className="h-3.5 w-3.5" />
            Import
          </button>
          <button
            type="button"
            title="Print current page"
            onClick={() => window.print()}
            className="flex flex-col items-center gap-0.5 rounded-lg border border-ink/25 bg-white py-1.5 font-ui text-[10px] text-ink hover:bg-sage"
          >
            <Printer className="h-3.5 w-3.5" />
            Print
          </button>
        </div>
        <button
          type="button"
          onClick={handleReset}
          className="mt-2 flex w-full items-center justify-center gap-1 rounded-lg py-1 font-ui text-[10px] text-ink-muted hover:bg-pink/30 hover:text-ink"
        >
          <RotateCcw className="h-3 w-3" />
          Reset planner
        </button>
        <input
          ref={fileInputRef}
          type="file"
          accept="application/json"
          className="sr-only"
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (file) importBackup(file);
            e.target.value = '';
          }}
        />
      </div>
    </div>
  );

  return (
    <div className="flex min-h-screen">
      {/* Desktop Sidebar */}
      <aside className="no-print sticky top-0 hidden h-screen w-60 shrink-0 border-r-2 border-ink bg-paper-warm/95 lg:block">
        {sidebarContent}
      </aside>

      {/* Mobile Drawer */}
      {sidebarOpen && (
        <div
          className="no-print fixed inset-0 z-50 flex lg:hidden"
          onClick={() => setSidebarOpen(false)}
        >
          <div className="fixed inset-0 bg-ink/40" />
          <aside
            className="relative z-10 h-full w-64 border-r-2 border-ink bg-paper-warm shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              aria-label="Close navigation menu"
              onClick={() => setSidebarOpen(false)}
              className="absolute right-3 top-3 rounded-full border border-ink bg-white p-1"
            >
              <X className="h-4 w-4" />
            </button>
            {sidebarContent}
          </aside>
        </div>
      )}

      {/* Main Content */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Mobile Top Bar */}
        <div className="no-print sticky top-0 z-30 flex items-center justify-between border-b-2 border-ink bg-paper/95 px-4 py-2.5 backdrop-blur lg:hidden">
          <button
            type="button"
            onClick={() => setSidebarOpen(true)}
            aria-label="Open navigation menu"
            className="inline-flex items-center gap-2 rounded-lg border-2 border-ink bg-butter px-2.5 py-1 font-ui text-xs font-semibold text-ink shadow-scrap-sm"
          >
            <Menu className="h-4 w-4" />
            Menu
          </button>
          <span className="font-display text-sm text-ink">
            {activeMonthMeta ? activeMonthMeta.name : 'Cinema Planner 2027'}
          </span>
          <span className="font-ui text-[11px] font-medium text-forest">
            {saveNotice === 'error' ? 'Full' : 'Saved ✓'}
          </span>
        </div>

        {/* Month Sub-Tab Bar */}
        {route.view === 'month' && activeMonthMeta && (
          <div className="no-print sticky top-[49px] z-20 border-b border-ink/15 bg-paper/95 px-4 py-2.5 backdrop-blur lg:top-0">
            <div className="mx-auto flex max-w-5xl items-center gap-1.5 overflow-x-auto pb-0.5">
              {MONTH_TABS.map((t) => {
                const active = route.tab === t.id;
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => navigate({ view: 'month', month: route.month, tab: t.id })}
                    className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-3 py-1.5 font-ui text-xs font-medium transition-colors ${
                      active
                        ? 'border-ink bg-ink text-paper shadow-scrap-sm'
                        : 'border-ink/20 bg-white text-ink-soft hover:border-ink hover:text-ink'
                    }`}
                  >
                    {t.icon}
                    <span>{t.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Active View Canvas */}
        <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
          {authNotice && (
            <div
              role="status"
              className="no-print scrap-card-soft mb-4 flex items-center justify-between gap-2 bg-sage px-4 py-2 font-hand text-sm font-bold text-ink"
            >
              <span>{authNotice}</span>
              <button type="button" onClick={() => setAuthNotice(null)} aria-label="Dismiss notice">
                <X className="h-4 w-4" />
              </button>
            </div>
          )}

          {showImportLocal && user && (
            <div className="no-print scrap-card-soft mb-4 flex flex-wrap items-center justify-between gap-3 bg-butter px-4 py-2.5">
              <span className="font-hand text-sm text-ink">
                Existing planner data was found on this browser. Import it into your private cloud account?
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    importLocalGuestData();
                    setShowImportLocal(false);
                    showAuthToast('Imported your local planner into your private cloud account!');
                  }}
                  className="rounded-lg border border-ink bg-sage px-3 py-1 font-ui text-xs font-semibold text-ink hover:bg-white"
                >
                  Import to my account
                </button>
                <button
                  type="button"
                  onClick={() => setShowImportLocal(false)}
                  className="rounded-lg border border-ink/30 bg-white px-2.5 py-1 font-ui text-xs text-ink-muted hover:text-ink"
                >
                  Keep fresh
                </button>
              </div>
            </div>
          )}

          {route.view === 'cover' && (
            <CoverView
              cover={state.cover}
              onChange={(cover) => setState((prev) => ({ ...prev, cover }))}
              onNavigate={navigate}
            />
          )}

          {route.view === 'vision' && (
            <VisionBoardView
              slots={state.visionBoard}
              onChange={(visionBoard) => setState((prev) => ({ ...prev, visionBoard }))}
            />
          )}

          {route.view === 'year' && <YearGlanceView onNavigate={navigate} />}

          {route.view === 'script' && (
            <ScriptView
              script={state.script2027}
              onChange={(script2027) => setState((prev) => ({ ...prev, script2027 }))}
            />
          )}

          {route.view === 'goals' && (
            <BigGoalsView
              goals={state.bigGoals}
              habitsToStart={state.habitsToStart}
              habitsToQuit={state.habitsToQuit}
              onGoalsChange={(bigGoals) => setState((prev) => ({ ...prev, bigGoals }))}
              onHabitsStartChange={(habitsToStart) => setState((prev) => ({ ...prev, habitsToStart }))}
              onHabitsQuitChange={(habitsToQuit) => setState((prev) => ({ ...prev, habitsToQuit }))}
            />
          )}

          {route.view === 'bucket' && (
            <Bucket27View
              items={state.bucket27}
              onChange={(bucket27) => setState((prev) => ({ ...prev, bucket27 }))}
            />
          )}

          {route.view === 'dailyTodo' && (
            <DailyTodoView
              selectedDate={dailyTodoDate}
              onSelectDate={(nextDate) => {
                setDailyTodoDate(nextDate);
                setRoute({ view: 'dailyTodo', date: nextDate });
              }}
              allDailyTodos={state.dailyTodos || {}}
              onUpdateDay={updateDailyTodoDay}
              onCarryForward={carryForwardDailyTasks}
            />
          )}

          {route.view === 'month' && activeMonthMeta && activeMonthState && (
            <>
              {route.tab === 'chapter' && (
                <MonthChapterView
                  meta={activeMonthMeta}
                  directorName={state.cover.directorName}
                  onOpenTab={(tab) => navigate({ view: 'month', month: route.month, tab })}
                />
              )}
              {route.tab === 'calendar' && (
                <MonthCalendarView
                  meta={activeMonthMeta}
                  data={activeMonthState}
                  onChange={(updater) => updateMonth(route.month, updater)}
                  onOpenDailyTodo={openDailyTodo}
                />
              )}
              {route.tab === 'targets' && (
                <MonthTargetsView
                  meta={activeMonthMeta}
                  data={activeMonthState}
                  onChange={(updater) => updateMonth(route.month, updater)}
                />
              )}
              {route.tab === 'weekly' && (
                <WeeklySpreadView
                  meta={activeMonthMeta}
                  weeksState={state.weeks}
                  onUpdateDay={updateDay}
                  onUpdateWrap={updateWeekWrap}
                  onOpenDailyTodo={openDailyTodo}
                />
              )}
              {route.tab === 'habits' && (
                <HabitTrackerView
                  meta={activeMonthMeta}
                  data={activeMonthState}
                  onChange={(updater) => updateMonth(route.month, updater)}
                />
              )}
              {route.tab === 'review' && (
                <MonthReviewView
                  meta={activeMonthMeta}
                  data={activeMonthState}
                  onChange={(updater) => updateMonth(route.month, updater)}
                />
              )}
              {route.tab === 'diary' && (
                <DearDiaryView
                  meta={activeMonthMeta}
                  data={activeMonthState}
                  onChange={(updater) => updateMonth(route.month, updater)}
                />
              )}
              {route.tab === 'notebook' && (
                <DirectorsNotebookView
                  meta={activeMonthMeta}
                  data={activeMonthState}
                  onChange={(updater) => updateMonth(route.month, updater)}
                />
              )}
            </>
          )}

          {route.view === 'wrap' && (
            <WrapView
              wrap={state.wrap2027}
              onChange={(wrap2027) => setState((prev) => ({ ...prev, wrap2027 }))}
            />
          )}
        </main>
      </div>

      {authModalMode && (
        <AuthModal
          mode={authModalMode}
          onModeChange={setAuthModalMode}
          onClose={() => setAuthModalMode(null)}
          onSuccess={showAuthToast}
        />
      )}
    </div>
  );
}
