import React from 'react';
import { Check, Target } from 'lucide-react';
import { PageFooter, PageHeader } from '../components/PageHeader';
import type { BigGoal } from '../types';

interface BigGoalsViewProps {
  goals: BigGoal[];
  habitsToStart: string;
  habitsToQuit: string;
  onGoalsChange: (next: BigGoal[]) => void;
  onHabitsStartChange: (v: string) => void;
  onHabitsQuitChange: (v: string) => void;
}

export const BigGoalsView: React.FC<BigGoalsViewProps> = ({
  goals,
  habitsToStart,
  habitsToQuit,
  onGoalsChange,
  onHabitsStartChange,
  onHabitsQuitChange,
}) => {
  const completedCount = goals.filter((g) => g.done).length;

  const update = (id: number, patch: Partial<BigGoal>) => {
    onGoalsChange(goals.map((g) => (g.id === id ? { ...g, ...patch } : g)));
  };

  return (
    <div>
      <PageHeader
        icon={<Target className="h-9 w-9 text-coral" strokeWidth={2} />}
        title="Big Goals 2027"
        tamil="இலக்கு கண்காணிப்பு"
        subtitle={`yearly · ${completedCount} / 12 completed`}
      />

      <div className="scrap-card overflow-x-auto bg-white p-3 sm:p-5">
        <table className="w-full min-w-[680px] border-collapse">
          <thead>
            <tr className="border-b-2 border-ink font-hand text-sm font-bold text-forest">
              <th className="w-10 py-2 text-center">#</th>
              <th className="py-2 text-left">goal</th>
              <th className="py-2 text-left">why it matters</th>
              <th className="w-10 py-2 text-center">Q1</th>
              <th className="w-10 py-2 text-center">Q2</th>
              <th className="w-10 py-2 text-center">Q3</th>
              <th className="w-10 py-2 text-center">Q4</th>
              <th className="w-14 py-2 text-center">done</th>
            </tr>
          </thead>
          <tbody>
            {goals.map((g) => (
              <tr key={g.id} className="border-b border-dashed border-ink/20">
                <td className="py-2 text-center font-ui text-xs font-semibold text-coral tabular-nums">
                  {g.id}
                </td>
                <td className="px-2 py-1.5">
                  <input
                    type="text"
                    value={g.goal}
                    onChange={(e) => update(g.id, { goal: e.target.value })}
                    placeholder="Big goal..."
                    aria-label={`Goal ${g.id}`}
                    className={`w-full bg-transparent font-hand text-base focus:outline-none ${
                      g.done ? 'text-ink-muted line-through' : 'text-ink'
                    }`}
                  />
                </td>
                <td className="px-2 py-1.5">
                  <input
                    type="text"
                    value={g.why}
                    onChange={(e) => update(g.id, { why: e.target.value })}
                    placeholder="Why it matters..."
                    aria-label={`Why goal ${g.id} matters`}
                    className="w-full bg-transparent font-hand text-sm text-ink-soft focus:outline-none"
                  />
                </td>
                {(['q1', 'q2', 'q3', 'q4'] as const).map((q) => (
                  <td key={q} className="py-1.5 text-center">
                    <button
                      type="button"
                      onClick={() => update(g.id, { [q]: !g[q] })}
                      aria-label={`Goal ${g.id} ${q.toUpperCase()}`}
                      className={`mx-auto flex h-5 w-5 items-center justify-center rounded border-2 border-ink transition-colors ${
                        g[q] ? 'bg-sky text-ink' : 'bg-white hover:bg-sky-soft'
                      }`}
                    >
                      {g[q] && <Check className="h-3.5 w-3.5" strokeWidth={2.8} />}
                    </button>
                  </td>
                ))}
                <td className="py-1.5 text-center">
                  <button
                    type="button"
                    onClick={() => update(g.id, { done: !g.done })}
                    aria-label={`Goal ${g.id} done`}
                    className={`mx-auto flex h-6 w-6 items-center justify-center rounded-md border-2 border-ink transition-colors ${
                      g.done ? 'bg-sage text-forest' : 'bg-white hover:bg-sage/40'
                    }`}
                  >
                    {g.done && <Check className="h-4 w-4" strokeWidth={3} />}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Habits to start / quit */}
      <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2">
        <div className="scrap-card-soft bg-sage p-4 sm:p-5">
          <h2 className="font-hand text-lg font-bold text-forest">habits to start ✦</h2>
          <textarea
            rows={4}
            value={habitsToStart}
            onChange={(e) => onHabitsStartChange(e.target.value)}
            placeholder="Morning walks, daily reading, deep work..."
            aria-label="Habits to start"
            className="ruled-paper mt-2 w-full resize-none bg-transparent font-hand text-base text-ink focus:outline-none"
          />
        </div>

        <div className="scrap-card-soft bg-blush p-4 sm:p-5">
          <h2 className="font-hand text-lg font-bold text-coral">habits to quit ✗</h2>
          <textarea
            rows={4}
            value={habitsToQuit}
            onChange={(e) => onHabitsQuitChange(e.target.value)}
            placeholder="Doomscrolling, late nights, saying yes to everything..."
            aria-label="Habits to quit"
            className="ruled-paper mt-2 w-full resize-none bg-transparent font-hand text-base text-ink focus:outline-none"
          />
        </div>
      </div>

      <PageFooter rightLabel="big goals 2027" />
    </div>
  );
};
