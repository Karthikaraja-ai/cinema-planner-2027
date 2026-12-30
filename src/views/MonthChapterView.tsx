import React from 'react';
import { ArrowRight, Sparkles, Star } from 'lucide-react';
import { Clapperboard, FilmTicketIcon, MonthMotifIcon, WashiTape } from '../components/ScrapbookArt';
import type { MonthMeta } from '../data/months';
import type { MonthTab } from '../types';

interface MonthChapterViewProps {
  meta: MonthMeta;
  directorName: string;
  onOpenTab: (tab: MonthTab) => void;
}

export const MonthChapterView: React.FC<MonthChapterViewProps> = ({ meta, directorName, onOpenTab }) => (
  <div
    className="relative overflow-hidden rounded-2xl border-2 border-ink px-5 py-8 shadow-scrap sm:px-10 sm:py-10"
    style={{ backgroundColor: meta.bgColor }}
  >
    <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
      <h1 className="title-shadow-white text-4xl sm:text-6xl">{meta.name}</h1>
      <p className="mt-2 font-tamil text-lg font-semibold text-forest sm:text-xl">
        {meta.tamil} · 2027
      </p>

      {/* Polaroid motif illustration */}
      <div className="relative mt-6 -rotate-1 rounded-md border border-ink/10 bg-white p-4 pb-6 shadow-polaroid">
        <WashiTape variant="pink" className="absolute -top-3 left-1/2 h-5 w-24 -translate-x-1/2 -rotate-2" />
        <Star className="absolute -right-4 top-6 h-8 w-8 text-ink" fill="#F6D33D" strokeWidth={2} />
        <Sparkles className="absolute -bottom-3 -left-5 h-7 w-7 text-forest" strokeWidth={2} />

        <div className="flex h-44 w-64 items-center justify-center rounded-sm bg-blush sm:h-52 sm:w-80">
          <MonthMotifIcon motif={meta.motif} className="h-36 w-52 sm:h-40 sm:w-60" />
        </div>
        <p className="mt-3 font-hand text-base text-ink">
          {meta.name} ✦ 2027
        </p>
      </div>

      {/* English Tagline */}
      <p className="mt-6 font-hand text-xl font-bold text-ink sm:text-2xl">
        “{meta.tagline}”
      </p>

      {/* Clapperboard + Thirukkural card */}
      <div className="mt-7 grid w-full grid-cols-1 items-center gap-6 md:grid-cols-2">
        <div className="flex justify-center">
          <Clapperboard
            className="-rotate-2"
            topLeftLabel="STARRING"
            topLeftValue={directorName.trim() || 'me, the hero ✦'}
            bottomLeftLabel="SCENE"
            bottomLeftValue={`${meta.chapter} / 12`}
            bottomRightLabel="TAKE"
            bottomRightValue="2027"
          />
        </div>

        <div className="relative mx-auto w-full max-w-sm rotate-1">
          <WashiTape variant="yellow" className="absolute -top-3 left-1/2 h-4 w-24 -translate-x-1/2" />
          <div className="scrap-card bg-white p-5 text-left">
            <div className="font-tamil text-sm font-semibold leading-relaxed text-ink sm:text-base">
              {meta.kuralTamil.map((line, i) => (
                <div key={i}>{line}</div>
              ))}
            </div>
            <p className="mt-2.5 font-hand text-base italic text-ink-soft">
              {meta.kuralEnglish}
            </p>
            <p className="mt-2 font-tamil text-xs font-semibold text-forest">
              — {meta.kuralRef}
            </p>
          </div>
        </div>
      </div>

      {/* Quick navigation buttons inside chapter */}
      <div className="mt-8 flex flex-wrap items-center justify-center gap-2.5">
        <button
          type="button"
          onClick={() => onOpenTab('calendar')}
          className="scrap-card-soft inline-flex items-center gap-1.5 bg-white px-4 py-2 font-ui text-sm font-semibold text-ink hover:bg-butter"
        >
          Calendar
          <ArrowRight className="h-3.5 w-3.5" />
        </button>
        <button
          type="button"
          onClick={() => onOpenTab('targets')}
          className="scrap-card-soft bg-white px-4 py-2 font-ui text-sm font-medium text-ink hover:bg-sage"
        >
          Targets
        </button>
        <button
          type="button"
          onClick={() => onOpenTab('weekly')}
          className="scrap-card-soft bg-white px-4 py-2 font-ui text-sm font-medium text-ink hover:bg-pink/60"
        >
          Weekly Spreads
        </button>
        <button
          type="button"
          onClick={() => onOpenTab('habits')}
          className="scrap-card-soft bg-white px-4 py-2 font-ui text-sm font-medium text-ink hover:bg-sky-soft"
        >
          Daily Takes
        </button>
      </div>

      <div className="mt-8 flex w-full items-center justify-between font-hand text-xs text-ink/60">
        <span>✿ cinema planner 2027</span>
        <FilmTicketIcon className="hidden h-7 w-12 rotate-3 sm:block" />
        <span>chapter {meta.chapter} ✿</span>
      </div>
    </div>
  </div>
);
