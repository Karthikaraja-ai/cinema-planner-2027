import React from 'react';
import { Check, ListChecks } from 'lucide-react';
import { PageFooter, PageHeader } from '../components/PageHeader';
import type { BucketItem } from '../types';

interface Bucket27ViewProps {
  items: BucketItem[];
  onChange: (next: BucketItem[]) => void;
}

export const Bucket27View: React.FC<Bucket27ViewProps> = ({ items, onChange }) => {
  const doneCount = items.filter((i) => i.done).length;
  const pct = Math.round((doneCount / items.length) * 100);

  return (
    <div>
      <PageHeader
        icon={<ListChecks className="h-9 w-9 text-forest" strokeWidth={2} />}
        title="27 for 2027"
        tamil="செய்ய வேண்டியவை"
        subtitle={`bucket list · master to-do · ${doneCount} / 27 done (${pct}%)`}
      />

      {/* Progress ribbon */}
      <div className="scrap-card-soft mb-5 flex items-center gap-3 bg-butter/80 px-4 py-3">
        <span className="font-ui text-xs font-semibold text-ink tabular-nums">{doneCount}/27</span>
        <div className="h-3 flex-1 overflow-hidden rounded-full border-2 border-ink bg-white">
          <div
            className="h-full bg-forest transition-[width] duration-200"
            style={{ width: `${pct}%` }}
          />
        </div>
        <span className="font-ui text-xs font-semibold text-forest tabular-nums">{pct}%</span>
      </div>

      <div className="scrap-card bg-white p-4 sm:p-6">
        <div className="grid grid-cols-1 gap-x-8 gap-y-2 md:grid-cols-2">
          {items.map((item) => (
            <div
              key={item.id}
              className="flex items-center gap-2.5 border-b border-dashed border-ink/20 py-1.5"
            >
              <button
                type="button"
                onClick={() =>
                  onChange(items.map((it) => (it.id === item.id ? { ...it, done: !it.done } : it)))
                }
                aria-label={`Mark bucket item ${item.id} ${item.done ? 'incomplete' : 'complete'}`}
                className={`flex h-5 w-5 shrink-0 items-center justify-center rounded border-2 border-ink transition-colors ${
                  item.done ? 'bg-sage text-forest' : 'bg-white hover:bg-butter/60'
                }`}
              >
                {item.done && <Check className="h-3.5 w-3.5" strokeWidth={3} />}
              </button>
              <span className="w-6 shrink-0 font-ui text-xs font-semibold text-coral tabular-nums">
                {item.id}.
              </span>
              <input
                type="text"
                value={item.text}
                onChange={(e) =>
                  onChange(items.map((it) => (it.id === item.id ? { ...it, text: e.target.value } : it)))
                }
                placeholder="Write a 2027 dream or task..."
                aria-label={`Bucket item ${item.id}`}
                className={`w-full bg-transparent font-hand text-base focus:outline-none ${
                  item.done ? 'text-ink-muted line-through' : 'text-ink'
                }`}
              />
            </div>
          ))}
        </div>
      </div>

      <PageFooter rightLabel="27 for 2027" />
    </div>
  );
};
