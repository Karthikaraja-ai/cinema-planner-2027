import React, { useState } from 'react';
import { Check, Droplet } from 'lucide-react';
import { PageFooter } from '../components/PageHeader';
import { HeartRating, MoodPicker, StarRating } from '../components/RatingControls';
import { FilmstripHeader, WashiTape } from '../components/ScrapbookArt';
import { getWeeksForMonth, type MonthMeta } from '../data/months';
import { createEmptyDay } from '../hooks/usePlannerStore';
import type { DayEntry, WeekEntry } from '../types';

interface WeeklySpreadViewProps {
  meta: MonthMeta;
  weeksState: Record<string, WeekEntry>;
  onUpdateDay: (weekHeader: string, dayKey: string, updater: (prev: DayEntry) => DayEntry) => void;
  onUpdateWrap: (weekHeader: string, weekendWrap: string) => void;
  onOpenDailyTodo?: (dateIso: string) => void;
}

export const WeeklySpreadView: React.FC<WeeklySpreadViewProps> = ({
  meta,
  weeksState,
  onUpdateDay,
  onUpdateWrap,
  onOpenDailyTodo,
}) => {
  const monthWeeks = getWeeksForMonth(meta.index);
  const [activeIdx, setActiveIdx] = useState(0);
  const currentWeek = monthWeeks[Math.min(activeIdx, monthWeeks.length - 1)];

  if (!currentWeek) return null;

  const weekState = weeksState[currentWeek.header];

  return (
    <div>
      {/* Week switcher tabs */}
      <div className="mb-4 flex flex-wrap items-center gap-2">
        {monthWeeks.map((w, idx) => {
          const shortLabel = w.header.split(' ').slice(0, 2).join(' ');
          const active = idx === activeIdx;
          return (
            <button
              key={w.header}
              type="button"
              onClick={() => setActiveIdx(idx)}
              className={`rounded-full border-2 border-ink px-3.5 py-1 font-ui text-xs font-semibold transition-transform ${
                active
                  ? 'bg-butter-bright text-ink shadow-scrap-sm'
                  : 'bg-white text-ink-soft hover:bg-butter/40'
              }`}
            >
              {shortLabel}
            </button>
          );
        })}
      </div>

      {/* Filmstrip Banner */}
      <div className="relative mb-5">
        <WashiTape variant="pink" className="mx-auto -mb-2.5 hidden h-4 w-24 sm:block" />
        <FilmstripHeader
          title={currentWeek.header.split(' ').slice(0, 2).join(' ')}
          subtitle={currentWeek.header.split(' ').slice(2).join(' ')}
          right={meta.tamil}
        />
      </div>

      {/* Day cards */}
      <div className="space-y-4">
        {currentWeek.days.map((d) => {
          const dayKey = `${d.day}-${d.dow}`;
          const entry = weekState?.days[dayKey] || createEmptyDay();
          const isWeekend = d.dow === 'Sat' || d.dow === 'Sun';

          return (
            <div
              key={dayKey}
              className={`scrap-card-soft p-4 ${isWeekend ? 'bg-blush/55' : 'bg-white'}`}
            >
              <div className="mb-2 flex flex-wrap items-baseline justify-between gap-2 border-b border-dashed border-ink/20 pb-1.5">
                <div className="flex items-baseline gap-2">
                  <span className={`font-display text-lg tabular-nums ${isWeekend ? 'text-coral' : 'text-ink'}`}>
                    {d.day}
                  </span>
                  <span className={`font-hand text-base font-bold ${isWeekend ? 'text-coral' : 'text-forest'}`}>
                    {d.dow}
                  </span>
                  {d.holiday && (
                    <span className="rounded-full border border-ink/25 bg-butter px-2 py-0.5 font-hand text-xs text-ink">
                      ★ {d.holiday}
                    </span>
                  )}
                  {onOpenDailyTodo &&
                    !((activeIdx === 0 && d.day > 15) || (activeIdx === monthWeeks.length - 1 && d.day < 15)) && (
                      <button
                        type="button"
                        onClick={() => {
                          const mm = String(meta.index).padStart(2, '0');
                          const dd = String(d.day).padStart(2, '0');
                          onOpenDailyTodo(`2027-${mm}-${dd}`);
                        }}
                        className="rounded-full border border-ink/25 bg-sage/60 px-2 py-0.5 font-ui text-[10px] font-medium text-ink hover:border-ink hover:bg-butter"
                      >
                        Daily To-Do →
                      </button>
                    )}
                </div>
                {d.quote && (
                  <p className="font-hand text-xs italic text-ink-muted sm:text-sm">✦ {d.quote}</p>
                )}
              </div>

              <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
                {/* To-do list */}
                <div className="lg:col-span-4">
                  <div className="mb-1 font-hand text-xs font-bold text-forest">to-do</div>
                  <div className="space-y-1">
                    {entry.todos.map((td) => (
                      <div key={td.id} className="flex items-center gap-2 border-b border-dashed border-ink/15 py-0.5">
                        <button
                          type="button"
                          onClick={() =>
                            onUpdateDay(currentWeek.header, dayKey, (prev) => ({
                              ...prev,
                              todos: prev.todos.map((t) => (t.id === td.id ? { ...t, done: !t.done } : t)),
                            }))
                          }
                          aria-label="Toggle daily task"
                          className={`flex h-4 w-4 shrink-0 items-center justify-center rounded border border-ink ${
                            td.done ? 'bg-sage text-forest' : 'bg-white'
                          }`}
                        >
                          {td.done && <Check className="h-3 w-3" strokeWidth={3} />}
                        </button>
                        <input
                          type="text"
                          value={td.text}
                          onChange={(e) =>
                            onUpdateDay(currentWeek.header, dayKey, (prev) => ({
                              ...prev,
                              todos: prev.todos.map((t) =>
                                t.id === td.id ? { ...t, text: e.target.value } : t
                              ),
                            }))
                          }
                          placeholder="task..."
                          className={`w-full bg-transparent font-hand text-sm focus:outline-none ${
                            td.done ? 'text-ink-muted line-through' : 'text-ink'
                          }`}
                        />
                      </div>
                    ))}
                  </div>
                </div>

                {/* Schedule / notes */}
                <div className="lg:col-span-4">
                  <div className="mb-1 font-hand text-xs font-bold text-forest">schedule · notes</div>
                  <textarea
                    rows={4}
                    value={entry.schedule}
                    onChange={(e) =>
                      onUpdateDay(currentWeek.header, dayKey, (prev) => ({
                        ...prev,
                        schedule: e.target.value,
                      }))
                    }
                    placeholder="Meetings, plans, quick thoughts..."
                    className="ruled-paper w-full resize-none bg-transparent font-hand text-sm text-ink focus:outline-none"
                  />
                </div>

                {/* Right mini tracker */}
                <div className="rounded-lg border border-ink/15 bg-paper-warm/70 p-2.5 lg:col-span-4">
                  <div className="space-y-1.5 text-xs">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-hand text-sm text-ink-soft">healthy</span>
                      <HeartRating
                        label="Healthy"
                        value={entry.healthy}
                        onChange={(healthy) =>
                          onUpdateDay(currentWeek.header, dayKey, (prev) => ({ ...prev, healthy }))
                        }
                      />
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-hand text-sm text-ink-soft">productive</span>
                      <StarRating
                        label="Productive"
                        value={entry.productive}
                        onChange={(productive) =>
                          onUpdateDay(currentWeek.header, dayKey, (prev) => ({ ...prev, productive }))
                        }
                      />
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-hand text-sm text-ink-soft">habits</span>
                      <StarRating
                        label="Habits"
                        value={entry.habits}
                        onChange={(habits) =>
                          onUpdateDay(currentWeek.header, dayKey, (prev) => ({ ...prev, habits }))
                        }
                      />
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-hand text-sm text-ink-soft">mood</span>
                      <MoodPicker
                        value={entry.mood}
                        onChange={(mood) =>
                          onUpdateDay(currentWeek.header, dayKey, (prev) => ({ ...prev, mood }))
                        }
                      />
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-hand text-sm text-ink-soft">water</span>
                      <div className="inline-flex items-center gap-0.5">
                        {Array.from({ length: 8 }, (_, idx) => {
                          const filled = idx < entry.water;
                          return (
                            <button
                              key={idx}
                              type="button"
                              aria-label={`Water cup ${idx + 1}`}
                              onClick={() =>
                                onUpdateDay(currentWeek.header, dayKey, (prev) => ({
                                  ...prev,
                                  water: prev.water === idx + 1 ? idx : idx + 1,
                                }))
                              }
                              className="rounded p-0.5 hover:bg-sky-soft"
                            >
                              <Droplet
                                className="h-3.5 w-3.5"
                                color={filled ? '#1D7D4E' : '#9EB8C2'}
                                fill={filled ? '#A8D5E4' : 'transparent'}
                              />
                            </button>
                          );
                        })}
                      </div>
                    </div>
                    <div className="flex items-center justify-between gap-2 pt-0.5">
                      <span className="font-hand text-sm text-ink-soft">all done?</span>
                      <div className="inline-flex gap-1.5">
                        {(['yes', 'no'] as const).map((choice) => {
                          const active = entry.allDone === choice;
                          return (
                            <button
                              key={choice}
                              type="button"
                              onClick={() =>
                                onUpdateDay(currentWeek.header, dayKey, (prev) => ({
                                  ...prev,
                                  allDone: active ? null : choice,
                                }))
                              }
                              className={`rounded border border-ink px-2 py-0.5 font-hand text-xs ${
                                active
                                  ? choice === 'yes'
                                    ? 'bg-sage font-bold text-forest'
                                    : 'bg-pink font-bold text-ink'
                                  : 'bg-white text-ink-muted'
                              }`}
                            >
                              {choice}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Weekend wrap-up card */}
      <div className="scrap-card mt-5 bg-butter/85 p-4">
        <label htmlFor={`wrap-${currentWeek.header}`} className="block font-hand text-base font-bold text-ink">
          weekend &amp; week wrap-up
        </label>
        <textarea
          id={`wrap-${currentWeek.header}`}
          rows={3}
          value={weekState?.weekendWrap || ''}
          onChange={(e) => onUpdateWrap(currentWeek.header, e.target.value)}
          placeholder="Best win of the week, what you'll carry into next week..."
          className="ruled-paper mt-1 w-full resize-none bg-transparent font-hand text-base text-ink focus:outline-none"
        />
      </div>

      <PageFooter rightLabel={`${meta.name} · ${currentWeek.header.split(' ').slice(0, 2).join(' ')}`} />
    </div>
  );
};
