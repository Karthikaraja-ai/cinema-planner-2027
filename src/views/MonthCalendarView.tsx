import React, { useState } from 'react';
import { X } from 'lucide-react';
import { PageFooter, PageHeader } from '../components/PageHeader';
import { MonthMotifIcon, WashiTape } from '../components/ScrapbookArt';
import { MONTHS, type MonthMeta } from '../data/months';
import type { MonthDataState } from '../types';

interface MonthCalendarViewProps {
  meta: MonthMeta;
  data: MonthDataState;
  onChange: (updater: (prev: MonthDataState) => MonthDataState) => void;
  onOpenDailyTodo?: (dateIso: string) => void;
}

const DOW_HEADERS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

export const MonthCalendarView: React.FC<MonthCalendarViewProps> = ({ meta, data, onChange, onOpenDailyTodo }) => {
  const [selectedDay, setSelectedDay] = useState<number | null>(null);

  const prevMonth = MONTHS[(meta.index - 2 + 12) % 12];
  const leadingCount = meta.firstWeekdayMon0;
  const leadingDays = Array.from(
    { length: leadingCount },
    (_, i) => prevMonth.daysInMonth - leadingCount + i + 1
  );
  const currentDays = Array.from({ length: meta.daysInMonth }, (_, i) => i + 1);
  const totalCells = leadingCount + meta.daysInMonth;
  const trailingCount = (7 - (totalCells % 7)) % 7;
  const trailingDays = Array.from({ length: trailingCount }, (_, i) => i + 1);

  return (
    <div className="relative">
      <WashiTape variant="pink" className="mx-auto -mb-2 hidden h-4 w-28 -rotate-1 sm:block" />
      <PageHeader
        icon={<MonthMotifIcon motif={meta.motif} className="h-12 w-16" />}
        title={meta.name}
        tamil={meta.tamil}
        subtitle={`scene ${meta.chapter} · 2027`}
      />

      {/* Responsive calendar grid */}
      <div className="overflow-x-auto pb-2">
        <div className="min-w-[640px]">
          <div className="mb-2 grid grid-cols-7 gap-2 text-center font-hand text-base font-bold">
            {DOW_HEADERS.map((d, idx) => (
              <div key={d} className={idx >= 5 ? 'text-coral' : 'text-forest'}>
                {d}
              </div>
            ))}
          </div>

          <div className="grid grid-cols-7 gap-2">
            {leadingDays.map((d) => (
              <div
                key={`p-${d}`}
                className="min-h-[82px] rounded-lg border border-dashed border-ink/20 bg-paper-warm/60 p-1.5 font-display text-sm text-ink/25"
              >
                {d}
              </div>
            ))}

            {currentDays.map((day) => {
              const col = (leadingCount + day - 1) % 7;
              const isWeekend = col >= 5;
              const holiday = meta.holidays[day];
              const note = data.calendarNotes[day] || '';
              return (
                <button
                  key={day}
                  type="button"
                  onClick={() => setSelectedDay(day)}
                  className={`group flex min-h-[82px] flex-col rounded-lg border-2 border-ink p-1.5 text-left transition-transform hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-ink ${
                    isWeekend ? 'bg-blush' : 'bg-white'
                  } ${holiday ? 'ring-2 ring-butter-bright' : ''}`}
                >
                  <div className="flex items-start justify-between gap-1">
                    <span className={`font-display text-sm tabular-nums ${isWeekend ? 'text-coral' : 'text-ink'}`}>
                      {day}
                    </span>
                    {note && (
                      <span className="h-2 w-2 rounded-full bg-forest" title="Has note" />
                    )}
                  </div>
                  {holiday && (
                    <span className="mt-1 font-hand text-[11px] font-bold leading-tight text-forest">
                      ★ {holiday}
                    </span>
                  )}
                  {note && (
                    <span className="mt-1 line-clamp-2 font-hand text-xs leading-tight text-ink-soft">
                      {note}
                    </span>
                  )}
                </button>
              );
            })}

            {trailingDays.map((d) => (
              <div
                key={`n-${d}`}
                className="min-h-[82px] rounded-lg border border-dashed border-ink/20 bg-paper-warm/60 p-1.5 font-display text-sm text-ink/25"
              >
                {d}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Day note modal */}
      {selectedDay !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink/40 p-4"
          onClick={() => setSelectedDay(null)}
        >
          <div
            className="scrap-card w-full max-w-md bg-white p-5"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-dashed border-ink/25 pb-2">
              <h3 className="font-display text-lg text-ink">
                {meta.name} {selectedDay}, 2027
                {meta.holidays[selectedDay] && (
                  <span className="ml-2 font-hand text-sm text-forest">★ {meta.holidays[selectedDay]}</span>
                )}
              </h3>
              <button
                type="button"
                aria-label="Close day note"
                onClick={() => setSelectedDay(null)}
                className="rounded-full p-1 hover:bg-pink/50"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <textarea
              rows={4}
              autoFocus
              value={data.calendarNotes[selectedDay] || ''}
              onChange={(e) =>
                onChange((prev) => ({
                  ...prev,
                  calendarNotes: { ...prev.calendarNotes, [selectedDay]: e.target.value },
                }))
              }
              placeholder="Events, deadlines, birthdays, reminders..."
              className="ruled-paper mt-3 w-full resize-none bg-transparent font-hand text-base text-ink focus:outline-none"
            />
            <div className="mt-3 flex items-center justify-between gap-2">
              {onOpenDailyTodo ? (
                <button
                  type="button"
                  onClick={() => {
                    const mm = String(meta.index).padStart(2, '0');
                    const dd = String(selectedDay).padStart(2, '0');
                    setSelectedDay(null);
                    onOpenDailyTodo(`2027-${mm}-${dd}`);
                  }}
                  className="rounded-lg border border-ink bg-sage px-3 py-1.5 font-ui text-xs font-semibold text-ink hover:bg-butter"
                >
                  Open Daily To-Do →
                </button>
              ) : (
                <span />
              )}
              <button
                type="button"
                onClick={() => setSelectedDay(null)}
                className="scrap-card-soft bg-butter px-4 py-1.5 font-ui text-xs font-semibold text-ink"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Bottom 3 scrapbook boxes */}
      <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
        <div className="scrap-card bg-butter p-4">
          <label htmlFor={`plot-${meta.index}`} className="block font-hand text-base font-bold text-ink">
            main plot this month
          </label>
          <textarea
            id={`plot-${meta.index}`}
            rows={4}
            value={data.mainPlot}
            onChange={(e) => onChange((prev) => ({ ...prev, mainPlot: e.target.value }))}
            placeholder="Your #1 focus..."
            className="ruled-paper mt-1 w-full resize-none bg-transparent font-hand text-base text-ink focus:outline-none"
          />
        </div>

        <div className="scrap-card-soft bg-white p-4">
          <label htmlFor={`scenes-${meta.index}`} className="block font-hand text-base font-bold text-forest">
            key scenes · dates
          </label>
          <textarea
            id={`scenes-${meta.index}`}
            rows={4}
            value={data.keyScenes}
            onChange={(e) => onChange((prev) => ({ ...prev, keyScenes: e.target.value }))}
            placeholder="Trips, launches, milestones..."
            className="ruled-paper mt-1 w-full resize-none bg-transparent font-hand text-base text-ink focus:outline-none"
          />
        </div>

        <div className="scrap-card-soft bg-sage p-4">
          <label htmlFor={`budget-${meta.index}`} className="block font-hand text-base font-bold text-ink">
            budget ₹
          </label>
          <textarea
            id={`budget-${meta.index}`}
            rows={4}
            value={data.budget}
            onChange={(e) => onChange((prev) => ({ ...prev, budget: e.target.value }))}
            placeholder="Income / savings / spending..."
            className="ruled-paper mt-1 w-full resize-none bg-transparent font-hand text-base text-ink focus:outline-none"
          />
        </div>
      </div>

      <PageFooter rightLabel={meta.name} />
    </div>
  );
};
