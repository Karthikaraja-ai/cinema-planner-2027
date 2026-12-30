import React from 'react';
import { PageFooter, PageHeader } from '../components/PageHeader';
import { StarRating } from '../components/RatingControls';
import { FilmTicketIcon, WashiTape } from '../components/ScrapbookArt';
import type { MonthMeta } from '../data/months';
import type { MonthDataState } from '../types';

interface MonthReviewViewProps {
  meta: MonthMeta;
  data: MonthDataState;
  onChange: (updater: (prev: MonthDataState) => MonthDataState) => void;
}

export const MonthReviewView: React.FC<MonthReviewViewProps> = ({ meta, data, onChange }) => {
  // Auto-computed live stats from this month's targets, todos, and habits!
  const todosWithText = data.monthlyTodos.filter((t) => t.text.trim().length > 0);
  const todosDone = todosWithText.filter((t) => t.done).length;

  const targetsWithText = data.targets.filter((t) => t.text.trim().length > 0);
  const targetsDone = targetsWithText.filter((t) => t.status === 'done').length;

  const totalHabitSlots = data.habits.length * meta.daysInMonth;
  const totalHabitChecks = data.habits.reduce(
    (sum, h) => sum + Object.values(h.days).filter(Boolean).length,
    0
  );
  const habitsPct = totalHabitSlots > 0 ? Math.round((totalHabitChecks / totalHabitSlots) * 100) : 0;

  return (
    <div>
      <PageHeader
        icon={<FilmTicketIcon className="h-9 w-16" />}
        title="Month Wrap"
        tamil="மாத மதிப்பாய்வு"
        subtitle={`${meta.name} review`}
      />

      {/* Top stats bar */}
      <div className="scrap-card mb-6 grid grid-cols-2 gap-4 bg-butter p-4 text-center sm:grid-cols-4">
        <div>
          <div className="font-hand text-xs font-bold text-ink">tasks completed</div>
          <div className="mt-1 font-display text-xl text-ink tabular-nums">
            {todosDone} / {todosWithText.length}
          </div>
        </div>
        <div>
          <div className="font-hand text-xs font-bold text-ink">targets hit</div>
          <div className="mt-1 font-display text-xl text-ink tabular-nums">
            {targetsDone} / {targetsWithText.length}
          </div>
        </div>
        <div>
          <div className="font-hand text-xs font-bold text-ink">habits kept</div>
          <div className="mt-1 font-display text-xl text-forest tabular-nums">{habitsPct}%</div>
        </div>
        <div>
          <div className="font-hand text-xs font-bold text-ink">money saved</div>
          <div className="mt-1 flex items-center justify-center gap-1 font-display text-xl text-ink">
            <span>₹</span>
            <input
              type="text"
              value={data.wrap.moneySaved}
              onChange={(e) =>
                onChange((prev) => ({
                  ...prev,
                  wrap: { ...prev.wrap, moneySaved: e.target.value },
                }))
              }
              placeholder="0"
              aria-label="Money saved"
              className="w-24 border-b-2 border-ink/40 bg-transparent text-center font-hand text-lg focus:border-ink focus:outline-none"
            />
          </div>
        </div>
      </div>

      {/* 4 reflection boxes */}
      <div className="relative mb-6 grid grid-cols-1 gap-5 md:grid-cols-2">
        <WashiTape variant="yellow" className="absolute -top-3 left-16 hidden h-4 w-24 -rotate-2 sm:block" />
        <div className="scrap-card-soft bg-blush p-4">
          <label className="block font-hand text-base font-bold text-ink">hero moments ✦ wins</label>
          <textarea
            rows={4}
            value={data.wrap.heroMoments}
            onChange={(e) =>
              onChange((prev) => ({ ...prev, wrap: { ...prev.wrap, heroMoments: e.target.value } }))
            }
            className="ruled-paper mt-1 w-full resize-none bg-transparent font-hand text-base text-ink focus:outline-none"
          />
        </div>

        <div className="scrap-card-soft bg-sky p-4">
          <label className="block font-hand text-base font-bold text-ink">plot twists ✦ lessons</label>
          <textarea
            rows={4}
            value={data.wrap.plotTwists}
            onChange={(e) =>
              onChange((prev) => ({ ...prev, wrap: { ...prev.wrap, plotTwists: e.target.value } }))
            }
            className="ruled-paper mt-1 w-full resize-none bg-transparent font-hand text-base text-ink focus:outline-none"
          />
        </div>

        <div className="scrap-card-soft bg-sage p-4">
          <label className="block font-hand text-base font-bold text-ink">didn't finish — and why</label>
          <textarea
            rows={4}
            value={data.wrap.didntFinish}
            onChange={(e) =>
              onChange((prev) => ({ ...prev, wrap: { ...prev.wrap, didntFinish: e.target.value } }))
            }
            className="ruled-paper mt-1 w-full resize-none bg-transparent font-hand text-base text-ink focus:outline-none"
          />
        </div>

        <div className="scrap-card-soft bg-white p-4">
          <label className="block font-hand text-base font-bold text-forest">
            the sequel — next month I'll…
          </label>
          <textarea
            rows={4}
            value={data.wrap.sequel}
            onChange={(e) =>
              onChange((prev) => ({ ...prev, wrap: { ...prev.wrap, sequel: e.target.value } }))
            }
            className="ruled-paper mt-1 w-full resize-none bg-transparent font-hand text-base text-ink focus:outline-none"
          />
        </div>
      </div>

      {/* Chapter rating + song & movie */}
      <div className="scrap-card-soft mb-6 grid grid-cols-1 items-center gap-5 bg-pink/65 p-5 md:grid-cols-2">
        <div>
          <div className="mb-2 font-hand text-base font-bold text-ink">rate this chapter</div>
          <StarRating
            size="lg"
            label="Chapter rating"
            value={data.wrap.rating}
            onChange={(rating) =>
              onChange((prev) => ({ ...prev, wrap: { ...prev.wrap, rating } }))
            }
          />
        </div>

        <div className="space-y-2.5">
          <div>
            <label className="block font-hand text-sm font-bold text-ink">song of the month ♪</label>
            <input
              type="text"
              value={data.wrap.song}
              onChange={(e) =>
                onChange((prev) => ({ ...prev, wrap: { ...prev.wrap, song: e.target.value } }))
              }
              className="w-full border-b border-dashed border-ink/40 bg-transparent font-hand text-base text-ink focus:outline-none"
            />
          </div>
          <div>
            <label className="block font-hand text-sm font-bold text-ink">movie of the month</label>
            <input
              type="text"
              value={data.wrap.movie}
              onChange={(e) =>
                onChange((prev) => ({ ...prev, wrap: { ...prev.wrap, movie: e.target.value } }))
              }
              className="w-full border-b border-dashed border-ink/40 bg-transparent font-hand text-base text-ink focus:outline-none"
            />
          </div>
        </div>
      </div>

      {/* Bottom 2 boxes */}
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        <div className="scrap-card-soft bg-sage p-4">
          <label className="block font-hand text-base font-bold text-ink">best day of the month</label>
          <textarea
            rows={3}
            value={data.wrap.bestDay}
            onChange={(e) =>
              onChange((prev) => ({ ...prev, wrap: { ...prev.wrap, bestDay: e.target.value } }))
            }
            className="ruled-paper mt-1 w-full resize-none bg-transparent font-hand text-base text-ink focus:outline-none"
          />
        </div>

        <div className="scrap-card-soft bg-sky p-4">
          <label className="block font-hand text-base font-bold text-ink">people who made it special ♡</label>
          <textarea
            rows={3}
            value={data.wrap.people}
            onChange={(e) =>
              onChange((prev) => ({ ...prev, wrap: { ...prev.wrap, people: e.target.value } }))
            }
            className="ruled-paper mt-1 w-full resize-none bg-transparent font-hand text-base text-ink focus:outline-none"
          />
        </div>
      </div>

      <PageFooter rightLabel={`${meta.name} wrap`} />
    </div>
  );
};
