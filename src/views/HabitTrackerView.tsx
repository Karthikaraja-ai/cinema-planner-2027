import React from 'react';
import { Heart, Plus, Trash2 } from 'lucide-react';
import { PageFooter, PageHeader } from '../components/PageHeader';
import { HeartRating, MoodPicker, StarRating, TenStepBar } from '../components/RatingControls';
import { MiniCameraIcon, WashiTape } from '../components/ScrapbookArt';
import type { MonthMeta } from '../data/months';
import type { MonthDataState } from '../types';

interface HabitTrackerViewProps {
  meta: MonthMeta;
  data: MonthDataState;
  onChange: (updater: (prev: MonthDataState) => MonthDataState) => void;
}

export const HabitTrackerView: React.FC<HabitTrackerViewProps> = ({ meta, data, onChange }) => {
  const days = Array.from({ length: meta.daysInMonth }, (_, i) => i + 1);

  const toggleDay = (habitId: string, day: number) => {
    onChange((prev) => ({
      ...prev,
      habits: prev.habits.map((h) =>
        h.id === habitId
          ? { ...h, days: { ...h.days, [day]: !h.days[day] } }
          : h
      ),
    }));
  };

  const addHabit = () => {
    onChange((prev) => ({
      ...prev,
      habits: [
        ...prev.habits,
        { id: `m${meta.index}-hb-${Date.now()}`, name: 'new habit', days: {}, rating: 0 },
      ],
    }));
  };

  return (
    <div>
      <PageHeader
        icon={<MiniCameraIcon className="h-11 w-12" />}
        title="Daily Takes"
        tamil="பழக்கங்கள்"
        subtitle={`${meta.name} habit tracker`}
      />

      {/* Main habit grid */}
      <div className="scrap-card mb-6 bg-white p-3 sm:p-4">
        <div className="overflow-x-auto">
        <table className="w-full min-w-[1040px] border-collapse">
          <thead>
            <tr className="border-b border-dashed border-ink/25 font-hand text-xs text-ink-muted">
              <th className="sticky left-0 z-10 min-w-[152px] bg-white py-2 pr-2 text-left text-sm font-bold text-forest">
                habit ✓
              </th>
              {days.map((d) => (
                <th key={d} className="w-6 min-w-[24px] py-2 text-center tabular-nums">
                  {d}
                </th>
              ))}
              <th className="w-28 min-w-[108px] py-2 text-center text-sm font-bold text-forest">rate</th>
              <th className="w-12 min-w-[44px] py-2 text-right text-sm font-bold text-forest">%</th>
              <th className="w-7 min-w-[28px]" />
            </tr>
          </thead>
          <tbody>
            {data.habits.map((habit, rowIdx) => {
              const checkedCount = days.reduce((acc, d) => acc + (habit.days[d] ? 1 : 0), 0);
              const pct = Math.round((checkedCount / meta.daysInMonth) * 100);
              const isPinkRow = rowIdx % 4 === 0;
              return (
                <tr key={habit.id} className="border-b border-dashed border-ink/15">
                  <td className="sticky left-0 z-10 min-w-[152px] bg-white py-1.5 pr-2">
                    <input
                      type="text"
                      value={habit.name}
                      onChange={(e) =>
                        onChange((prev) => ({
                          ...prev,
                          habits: prev.habits.map((h) =>
                            h.id === habit.id ? { ...h, name: e.target.value } : h
                          ),
                        }))
                      }
                      aria-label={`Habit name ${rowIdx + 1}`}
                      className="w-full min-w-[136px] bg-transparent font-hand text-sm text-ink focus:outline-none"
                    />
                  </td>
                  {days.map((d) => {
                    const checked = Boolean(habit.days[d]);
                    return (
                      <td key={d} className="py-1.5 text-center">
                        <button
                          type="button"
                          onClick={() => toggleDay(habit.id, d)}
                          aria-label={`${habit.name} day ${d}`}
                          aria-pressed={checked}
                          className={`mx-auto block h-5 w-5 rounded-full border border-ink transition-transform hover:scale-110 ${
                            checked
                              ? isPinkRow
                                ? 'bg-pink-deep'
                                : 'bg-forest'
                              : isPinkRow
                              ? 'bg-pink/35 hover:bg-pink/70'
                              : 'bg-white hover:bg-sage/60'
                          }`}
                        />
                      </td>
                    );
                  })}
                  <td className="px-1 py-1.5 text-center">
                    <StarRating
                      label={`Rate ${habit.name}`}
                      value={habit.rating}
                      onChange={(rating) =>
                        onChange((prev) => ({
                          ...prev,
                          habits: prev.habits.map((h) => (h.id === habit.id ? { ...h, rating } : h)),
                        }))
                      }
                    />
                  </td>
                  <td className="py-1.5 text-right font-ui text-xs font-semibold text-ink tabular-nums">
                    {pct}%
                  </td>
                  <td className="py-1.5 text-right">
                    <button
                      type="button"
                      aria-label={`Delete habit ${habit.name}`}
                      onClick={() =>
                        onChange((prev) => ({
                          ...prev,
                          habits: prev.habits.filter((h) => h.id !== habit.id),
                        }))
                      }
                      className="rounded p-1 text-ink-muted hover:bg-pink/40 hover:text-ink"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
        </div>

        <button
          type="button"
          onClick={addHabit}
          className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-ink bg-butter/80 px-3 py-1 font-ui text-xs font-semibold text-ink hover:bg-butter"
        >
          <Plus className="h-3.5 w-3.5" />
          Add habit
        </button>
      </div>

      {/* Weekly check-in table */}
      <div className="relative mb-6">
        <WashiTape variant="yellow" className="absolute -top-3 right-10 h-4 w-24 rotate-2" />
        <div className="scrap-card-soft overflow-x-auto bg-blush p-4">
          <h2 className="mb-2 font-hand text-base font-bold text-ink">weekly check-in</h2>
          <table className="w-full min-w-[540px] border-collapse">
            <thead>
              <tr className="border-b border-dashed border-ink/25 font-hand text-sm font-bold text-forest">
                <th className="w-16 py-1.5 text-left">week</th>
                <th className="py-1.5 text-left">how healthy</th>
                <th className="py-1.5 text-left">how productive</th>
                <th className="py-1.5 text-left">mood</th>
              </tr>
            </thead>
            <tbody>
              {data.weeklyCheckin.map((wk, idx) => (
                <tr key={idx} className="border-b border-dashed border-ink/15">
                  <td className="py-2 font-display text-sm text-ink tabular-nums">{idx + 1}</td>
                  <td className="py-2">
                    <HeartRating
                      label={`Week ${idx + 1} healthy`}
                      value={wk.healthy}
                      onChange={(healthy) =>
                        onChange((prev) => ({
                          ...prev,
                          weeklyCheckin: prev.weeklyCheckin.map((r, i) =>
                            i === idx ? { ...r, healthy } : r
                          ),
                        }))
                      }
                    />
                  </td>
                  <td className="py-2">
                    <StarRating
                      label={`Week ${idx + 1} productive`}
                      value={wk.productive}
                      onChange={(productive) =>
                        onChange((prev) => ({
                          ...prev,
                          weeklyCheckin: prev.weeklyCheckin.map((r, i) =>
                            i === idx ? { ...r, productive } : r
                          ),
                        }))
                      }
                    />
                  </td>
                  <td className="py-2">
                    <MoodPicker
                      value={wk.mood}
                      onChange={(mood) =>
                        onChange((prev) => ({
                          ...prev,
                          weeklyCheckin: prev.weeklyCheckin.map((r, i) =>
                            i === idx ? { ...r, mood } : r
                          ),
                        }))
                      }
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* 1-10 ratings */}
      <div className="mb-6 grid grid-cols-1 gap-4 md:grid-cols-2">
        <div className="scrap-card-soft bg-sage p-4">
          <div className="mb-2 flex items-center justify-between font-hand text-sm font-bold text-ink">
            <span>how HEALTHY was my month? (1–10)</span>
            <Heart className="h-4 w-4 text-coral" fill="#E97A50" />
          </div>
          <TenStepBar
            numbered
            label="Monthly health score"
            value={data.monthHealthy}
            onChange={(monthHealthy) => onChange((prev) => ({ ...prev, monthHealthy }))}
          />
        </div>

        <div className="scrap-card-soft bg-sky p-4">
          <div className="mb-2 font-hand text-sm font-bold text-ink">
            how PRODUCTIVE was my month? (1–10)
          </div>
          <TenStepBar
            numbered
            label="Monthly productivity score"
            value={data.monthProductive}
            onChange={(monthProductive) => onChange((prev) => ({ ...prev, monthProductive }))}
          />
        </div>
      </div>

      {/* Streak reward & habit notes */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <div className="scrap-card bg-butter p-4">
          <label htmlFor={`reward-${meta.index}`} className="block font-hand text-base font-bold text-ink">
            streak reward — if I keep it up, I get…
          </label>
          <textarea
            id={`reward-${meta.index}`}
            rows={4}
            value={data.streakReward}
            onChange={(e) => onChange((prev) => ({ ...prev, streakReward: e.target.value }))}
            className="ruled-paper mt-1 w-full resize-none bg-transparent font-hand text-base text-ink focus:outline-none"
          />
        </div>

        <div className="scrap-card-soft bg-white p-4">
          <label htmlFor={`hnotes-${meta.index}`} className="block font-hand text-base font-bold text-forest">
            habit notes
          </label>
          <textarea
            id={`hnotes-${meta.index}`}
            rows={4}
            value={data.habitNotes}
            onChange={(e) => onChange((prev) => ({ ...prev, habitNotes: e.target.value }))}
            className="ruled-paper mt-1 w-full resize-none bg-transparent font-hand text-base text-ink focus:outline-none"
          />
        </div>
      </div>

      <PageFooter rightLabel={`${meta.name} habits`} />
    </div>
  );
};
