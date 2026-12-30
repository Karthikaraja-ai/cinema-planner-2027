import React from 'react';
import { CalendarDays } from 'lucide-react';
import { PageFooter, PageHeader } from '../components/PageHeader';
import { MONTHS } from '../data/months';
import type { PlannerRoute } from '../types';

interface YearGlanceViewProps {
  onNavigate: (route: PlannerRoute) => void;
}

const DOW_LABELS = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];

export const YearGlanceView: React.FC<YearGlanceViewProps> = ({ onNavigate }) => (
  <div>
    <PageHeader
      icon={<CalendarDays className="h-9 w-9 text-forest" strokeWidth={2} />}
      title="2027 at a glance"
      tamil="ஆண்டு நாட்காட்டி"
      subtitle="the whole season · click any month to open"
    />

    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {MONTHS.map((m) => {
        const leadingBlanks = Array.from({ length: m.firstWeekdayMon0 });
        const days = Array.from({ length: m.daysInMonth }, (_, i) => i + 1);
        return (
          <button
            key={m.index}
            type="button"
            onClick={() => onNavigate({ view: 'month', month: m.index, tab: 'calendar' })}
            className="scrap-card-soft flex flex-col rounded-xl bg-white p-3.5 text-left transition-transform hover:-translate-y-0.5 hover:border-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-ink"
          >
            <div className="mb-2 flex items-baseline justify-between border-b border-dashed border-ink/20 pb-1.5">
              <div className="flex items-center gap-2">
                <span
                  className="inline-block h-3 w-3 rounded-full border border-ink"
                  style={{ backgroundColor: m.bgColor }}
                />
                <span className="font-display text-base text-ink">{m.name}</span>
              </div>
              <span className="font-tamil text-xs font-medium text-forest">{m.tamil}</span>
            </div>

            <div className="grid grid-cols-7 gap-y-1 text-center font-ui text-[10px]">
              {DOW_LABELS.map((d, idx) => (
                <div key={idx} className={idx >= 5 ? 'text-coral' : 'text-forest'}>
                  {d}
                </div>
              ))}
              {leadingBlanks.map((_, idx) => (
                <div key={`b-${idx}`} />
              ))}
              {days.map((day) => {
                const col = (m.firstWeekdayMon0 + day - 1) % 7;
                const isHoliday = Boolean(m.holidays[day]);
                return (
                  <div
                    key={day}
                    title={m.holidays[day] || undefined}
                    className={`mx-auto flex h-5 w-5 items-center justify-center rounded-full tabular-nums ${
                      isHoliday
                        ? 'bg-butter-bright font-semibold text-ink ring-1 ring-ink'
                        : col >= 5
                        ? 'text-coral'
                        : 'text-ink'
                    }`}
                  >
                    {day}
                  </div>
                );
              })}
            </div>

            {Object.keys(m.holidays).length > 0 && (
              <div className="mt-2.5 flex flex-wrap gap-1 border-t border-ink/10 pt-2">
                {Object.entries(m.holidays).map(([d, label]) => (
                  <span
                    key={d}
                    className="rounded-full border border-ink/25 bg-butter/60 px-2 py-0.5 font-hand text-[11px] text-ink"
                  >
                    ★ {d} {m.short}: {label}
                  </span>
                ))}
              </div>
            )}
          </button>
        );
      })}
    </div>

    <PageFooter rightLabel="2027 at a glance" />
  </div>
);
