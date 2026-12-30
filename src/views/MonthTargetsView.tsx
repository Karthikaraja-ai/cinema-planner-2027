import React from 'react';
import { Check, Sparkles } from 'lucide-react';
import { PageFooter, PageHeader } from '../components/PageHeader';
import { TenStepBar } from '../components/RatingControls';
import { WashiTape } from '../components/ScrapbookArt';
import type { MonthMeta } from '../data/months';
import type { MonthDataState, TargetStatus } from '../types';

interface MonthTargetsViewProps {
  meta: MonthMeta;
  data: MonthDataState;
  onChange: (updater: (prev: MonthDataState) => MonthDataState) => void;
}

const STATUS_OPTIONS: { value: TargetStatus; label: string; bg: string }[] = [
  { value: 'done', label: 'done', bg: '#CFE7D3' },
  { value: 'doing', label: 'doing', bg: '#FAE9A0' },
  { value: 'not_yet', label: 'not yet', bg: '#F2C6DC' },
];

export const MonthTargetsView: React.FC<MonthTargetsViewProps> = ({ meta, data, onChange }) => (
  <div>
    <PageHeader
      icon={
        <div className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-ink bg-butter-bright shadow-scrap-sm">
          <Sparkles className="h-6 w-6 text-ink" />
        </div>
      }
      title="Monthly Targets"
      tamil={`${meta.tamil} இலக்குகள்`}
      subtitle={`${meta.name} · aim & hit`}
    />

    {/* The ONE big target */}
    <div className="relative mb-6">
      <WashiTape variant="yellow" className="absolute -top-3 right-12 h-4 w-24 rotate-2" />
      <div className="scrap-card bg-butter p-4 sm:p-5">
        <label htmlFor={`big-t-${meta.index}`} className="block font-hand text-base font-bold text-ink">
          the ONE big target this month
        </label>
        <input
          id={`big-t-${meta.index}`}
          type="text"
          value={data.bigTarget}
          onChange={(e) => onChange((prev) => ({ ...prev, bigTarget: e.target.value }))}
          placeholder="Write your #1 breakthrough goal..."
          className="mt-1 mb-3 w-full border-b-2 border-ink/40 bg-transparent py-1 font-hand text-lg text-ink placeholder:text-ink/40 focus:border-ink focus:outline-none"
        />
        <TenStepBar
          value={data.bigProgress}
          onChange={(bigProgress) => onChange((prev) => ({ ...prev, bigProgress }))}
          label="Big target progress"
        />
        <div className="mt-1 grid grid-cols-10 text-center font-hand text-[10px] text-ink-soft sm:text-xs">
          {[10, 20, 30, 40, 50, 60, 70, 80, 90, 100].map((p) => (
            <span key={p}>{p}%</span>
          ))}
        </div>
      </div>
    </div>

    {/* Targets table */}
    <div className="scrap-card-soft mb-6 overflow-x-auto bg-white p-4">
      <table className="w-full min-w-[580px] border-collapse">
        <thead>
          <tr className="border-b border-dashed border-ink/30 font-hand text-sm font-bold text-forest">
            <th className="py-2 text-left">target</th>
            <th className="w-32 py-2 text-left">deadline</th>
            <th className="w-56 py-2 text-center">status — pick one</th>
          </tr>
        </thead>
        <tbody>
          {data.targets.map((row) => (
            <tr key={row.id} className="border-b border-dashed border-ink/15">
              <td className="py-2 pr-2">
                <input
                  type="text"
                  value={row.text}
                  onChange={(e) =>
                    onChange((prev) => ({
                      ...prev,
                      targets: prev.targets.map((t) => (t.id === row.id ? { ...t, text: e.target.value } : t)),
                    }))
                  }
                  placeholder="Write a target..."
                  className="w-full bg-transparent font-hand text-base text-ink focus:outline-none"
                />
              </td>
              <td className="py-2 pr-2">
                <input
                  type="text"
                  value={row.deadline}
                  onChange={(e) =>
                    onChange((prev) => ({
                      ...prev,
                      targets: prev.targets.map((t) =>
                        t.id === row.id ? { ...t, deadline: e.target.value } : t
                      ),
                    }))
                  }
                  placeholder="dd/mm"
                  className="w-full bg-transparent font-hand text-sm text-ink-soft focus:outline-none"
                />
              </td>
              <td className="py-2">
                <div className="flex items-center justify-center gap-1.5">
                  {STATUS_OPTIONS.map((opt) => {
                    const active = row.status === opt.value;
                    return (
                      <button
                        key={opt.value}
                        type="button"
                        onClick={() =>
                          onChange((prev) => ({
                            ...prev,
                            targets: prev.targets.map((t) =>
                              t.id === row.id ? { ...t, status: opt.value } : t
                            ),
                          }))
                        }
                        className={`rounded-full border border-ink px-2.5 py-0.5 font-hand text-xs transition-[transform,opacity] ${
                          active ? 'scale-105 font-bold opacity-100 ring-1 ring-ink' : 'opacity-45 hover:opacity-80'
                        }`}
                        style={{ backgroundColor: opt.bg }}
                      >
                        {opt.label}
                      </button>
                    );
                  })}
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>

    {/* Monthly to-do + 3 category targets */}
    <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
      <div className="scrap-card-soft bg-white p-4">
        <h2 className="mb-2 font-hand text-base font-bold text-forest">monthly to-do ✓</h2>
        <div className="space-y-1.5">
          {data.monthlyTodos.map((item) => (
            <div key={item.id} className="flex items-center gap-2 border-b border-dashed border-ink/15 py-1">
              <button
                type="button"
                onClick={() =>
                  onChange((prev) => ({
                    ...prev,
                    monthlyTodos: prev.monthlyTodos.map((td) =>
                      td.id === item.id ? { ...td, done: !td.done } : td
                    ),
                  }))
                }
                aria-label="Toggle monthly task"
                className={`flex h-5 w-5 shrink-0 items-center justify-center rounded border-2 border-ink ${
                  item.done ? 'bg-sage text-forest' : 'bg-white'
                }`}
              >
                {item.done && <Check className="h-3.5 w-3.5" strokeWidth={3} />}
              </button>
              <input
                type="text"
                value={item.text}
                onChange={(e) =>
                  onChange((prev) => ({
                    ...prev,
                    monthlyTodos: prev.monthlyTodos.map((td) =>
                      td.id === item.id ? { ...td, text: e.target.value } : td
                    ),
                  }))
                }
                placeholder="Task..."
                className={`w-full bg-transparent font-hand text-base focus:outline-none ${
                  item.done ? 'text-ink-muted line-through' : 'text-ink'
                }`}
              />
            </div>
          ))}
        </div>
      </div>

      <div className="flex flex-col gap-4">
        <div className="scrap-card-soft bg-sage p-4">
          <div className="font-hand text-base font-bold text-ink">health target</div>
          <input
            type="text"
            value={data.healthTarget}
            onChange={(e) => onChange((prev) => ({ ...prev, healthTarget: e.target.value }))}
            placeholder="e.g. Run 50km total"
            className="mt-1 mb-2 w-full border-b border-dashed border-ink/35 bg-transparent font-hand text-base text-ink focus:outline-none"
          />
          <TenStepBar
            value={data.healthProgress}
            onChange={(healthProgress) => onChange((prev) => ({ ...prev, healthProgress }))}
            label="Health target progress"
          />
        </div>

        <div className="scrap-card-soft bg-sky p-4">
          <div className="font-hand text-base font-bold text-ink">money target ₹</div>
          <input
            type="text"
            value={data.moneyTarget}
            onChange={(e) => onChange((prev) => ({ ...prev, moneyTarget: e.target.value }))}
            placeholder="e.g. Save ₹15,000"
            className="mt-1 mb-2 w-full border-b border-dashed border-ink/35 bg-transparent font-hand text-base text-ink focus:outline-none"
          />
          <TenStepBar
            value={data.moneyProgress}
            onChange={(moneyProgress) => onChange((prev) => ({ ...prev, moneyProgress }))}
            label="Money target progress"
          />
        </div>

        <div className="scrap-card-soft bg-blush p-4">
          <div className="font-hand text-base font-bold text-ink">learning target</div>
          <input
            type="text"
            value={data.learningTarget}
            onChange={(e) => onChange((prev) => ({ ...prev, learningTarget: e.target.value }))}
            placeholder="e.g. Finish 2 books"
            className="mt-1 mb-2 w-full border-b border-dashed border-ink/35 bg-transparent font-hand text-base text-ink focus:outline-none"
          />
          <TenStepBar
            value={data.learningProgress}
            onChange={(learningProgress) => onChange((prev) => ({ ...prev, learningProgress }))}
            label="Learning target progress"
          />
        </div>
      </div>
    </div>

    <PageFooter rightLabel={`${meta.name} targets`} />
  </div>
);
