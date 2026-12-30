import React from 'react';
import { Flower2, Heart } from 'lucide-react';
import { PageFooter, PageHeader } from '../components/PageHeader';
import { MoodPicker } from '../components/RatingControls';
import { WashiTape } from '../components/ScrapbookArt';
import type { MonthMeta } from '../data/months';
import type { MonthDataState } from '../types';

interface DearDiaryViewProps {
  meta: MonthMeta;
  data: MonthDataState;
  onChange: (updater: (prev: MonthDataState) => MonthDataState) => void;
}

export const DearDiaryView: React.FC<DearDiaryViewProps> = ({ meta, data, onChange }) => (
  <div>
    <PageHeader
      icon={<Heart className="h-9 w-9 text-ink" fill="#D97DA9" strokeWidth={2} />}
      title="Dear Diary"
      tamil="நாட்குறிப்பு"
      subtitle={`${meta.name} journal`}
    />

    {/* Top 3 scrapbook cards */}
    <div className="mb-6 grid grid-cols-1 gap-4 md:grid-cols-3">
      <div className="scrap-card-soft bg-sage p-4">
        <div className="mb-2 font-hand text-sm font-bold text-ink">mood of the month</div>
        <MoodPicker
          size="lg"
          value={data.diary.mood}
          onChange={(mood) => onChange((prev) => ({ ...prev, diary: { ...prev.diary, mood } }))}
        />
        <div className="mt-3 font-hand text-sm font-bold text-ink">in 3 words:</div>
        <input
          type="text"
          value={data.diary.threeWords}
          onChange={(e) =>
            onChange((prev) => ({ ...prev, diary: { ...prev.diary, threeWords: e.target.value } }))
          }
          placeholder="bold · calm · hopeful"
          className="mt-1 w-full border-b border-dashed border-ink/40 bg-transparent font-hand text-base text-ink focus:outline-none"
        />
      </div>

      <div className="scrap-card-soft bg-blush p-4">
        <div className="mb-2 font-hand text-sm font-bold text-ink">grateful for ♡</div>
        <div className="space-y-2">
          {[0, 1, 2].map((i) => (
            <div key={i} className="flex items-center gap-2 border-b border-dashed border-ink/25 pb-1">
              <span className="font-display text-sm text-coral">{i + 1}</span>
              <input
                type="text"
                value={data.diary.grateful[i] || ''}
                onChange={(e) => {
                  const nextG: [string, string, string] = [...data.diary.grateful] as [string, string, string];
                  nextG[i] = e.target.value;
                  onChange((prev) => ({ ...prev, diary: { ...prev.diary, grateful: nextG } }));
                }}
                placeholder="..."
                aria-label={`Grateful item ${i + 1}`}
                className="w-full bg-transparent font-hand text-base text-ink focus:outline-none"
              />
            </div>
          ))}
        </div>
      </div>

      <div className="relative">
        <WashiTape variant="pink" className="absolute -top-3 left-1/2 h-4 w-20 -translate-x-1/2 -rotate-2" />
        <div className="scrap-card h-full bg-butter p-4">
          <div className="font-hand text-sm font-bold text-ink">today's prompt</div>
          <p className="mt-2 font-hand text-lg font-bold leading-snug text-ink">{meta.diaryPrompt}</p>
        </div>
      </div>
    </div>

    {/* Main lined diary entry */}
    <div className="scrap-card relative bg-white p-5 sm:p-6">
      <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
        <label htmlFor={`diary-${meta.index}`} className="font-hand text-base font-bold text-forest">
          dear diary…
        </label>
        <div className="flex items-center gap-2 font-hand text-sm text-ink-muted">
          <span>date:</span>
          <input
            type="text"
            value={data.diary.date}
            onChange={(e) =>
              onChange((prev) => ({ ...prev, diary: { ...prev.diary, date: e.target.value } }))
            }
            placeholder="dd / mm"
            aria-label="Diary date"
            className="w-24 border-b border-ink/35 bg-transparent text-center font-hand text-sm text-ink focus:outline-none"
          />
        </div>
      </div>

      <textarea
        id={`diary-${meta.index}`}
        rows={14}
        value={data.diary.entry}
        onChange={(e) =>
          onChange((prev) => ({ ...prev, diary: { ...prev.diary, entry: e.target.value } }))
        }
        placeholder="Pour your thoughts onto the page..."
        className="ruled-paper w-full resize-y bg-transparent font-hand text-lg text-ink focus:outline-none"
      />

      <Flower2 className="pointer-events-none absolute bottom-4 right-4 h-9 w-9 text-pink-deep/80" />
    </div>

    <PageFooter rightLabel={`${meta.name} journal`} />
  </div>
);
