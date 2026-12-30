import React from 'react';
import { Heart, Star } from 'lucide-react';
import { PageFooter } from '../components/PageHeader';
import { PopcornWrapIcon, WashiTape } from '../components/ScrapbookArt';
import type { PlannerState } from '../types';

interface WrapViewProps {
  wrap: PlannerState['wrap2027'];
  onChange: (next: PlannerState['wrap2027']) => void;
}

export const WrapView: React.FC<WrapViewProps> = ({ wrap, onChange }) => (
  <div className="relative rounded-2xl border-2 border-ink bg-pink/65 px-5 py-10 text-center shadow-scrap sm:px-10">
    <h1 className="title-shadow-white text-4xl sm:text-5xl">That's a Wrap!</h1>
    <p className="mt-2 font-tamil text-xl font-semibold text-forest">
      இது முடிவல்ல, ஆரம்பம்.
    </p>

    <div className="relative mx-auto my-6 inline-block">
      <Star className="absolute -left-10 bottom-8 h-8 w-8 text-ink" fill="#F6D33D" strokeWidth={2} />
      <Heart className="absolute -right-10 bottom-10 h-8 w-8 text-ink" fill="#D97DA9" strokeWidth={2} />
      <div className="-rotate-2 rounded-md border border-ink/10 bg-white p-4 pb-6 shadow-polaroid">
        <div className="flex h-40 w-64 items-center justify-center rounded-sm bg-butter">
          <PopcornWrapIcon className="h-32 w-32" />
        </div>
        <p className="mt-2.5 font-hand text-base text-ink">see you in 2028 ✦</p>
      </div>
    </div>

    <p className="font-hand text-lg font-bold text-ink">“not an ending — a beginning.”</p>
    <p className="mx-auto mt-1 max-w-lg font-hand text-base text-ink-soft">
      roll the credits of 2027: who stood by you, what you built, who you became.
    </p>

    <div className="relative mx-auto mt-6 max-w-2xl text-left">
      <WashiTape variant="yellow" className="absolute -top-3 left-1/2 h-4 w-24 -translate-x-1/2" />
      <div className="scrap-card bg-white p-5">
        <label htmlFor="wrap-credits" className="block font-hand text-base font-bold text-forest">
          credits ✦ thank you to...
        </label>
        <textarea
          id="wrap-credits"
          rows={5}
          value={wrap.credits}
          onChange={(e) => onChange({ ...wrap, credits: e.target.value })}
          placeholder="Write the names, moments, and memories that made 2027 unforgettable..."
          className="ruled-paper mt-2 w-full resize-none bg-transparent font-hand text-base text-ink focus:outline-none"
        />
      </div>
    </div>

    <div className="mx-auto mt-5 grid max-w-2xl grid-cols-1 gap-4 text-left sm:grid-cols-2">
      <div className="scrap-card-soft bg-butter p-4">
        <label htmlFor="wrap-win" className="block font-hand text-sm font-bold text-ink">
          biggest blockbuster win
        </label>
        <textarea
          id="wrap-win"
          rows={3}
          value={wrap.biggestWin}
          onChange={(e) => onChange({ ...wrap, biggestWin: e.target.value })}
          className="ruled-paper mt-1 w-full resize-none bg-transparent font-hand text-base text-ink focus:outline-none"
        />
      </div>
      <div className="scrap-card-soft bg-sage p-4">
        <label htmlFor="wrap-next" className="block font-hand text-sm font-bold text-ink">
          trailer for 2028
        </label>
        <textarea
          id="wrap-next"
          rows={3}
          value={wrap.nextChapter}
          onChange={(e) => onChange({ ...wrap, nextChapter: e.target.value })}
          className="ruled-paper mt-1 w-full resize-none bg-transparent font-hand text-base text-ink focus:outline-none"
        />
      </div>
    </div>

    <PageFooter rightLabel="fin." />
  </div>
);
