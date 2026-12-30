import React from 'react';
import { ArrowRight, Flower2, Heart, Sparkles, Star } from 'lucide-react';
import { Clapperboard, MiniCameraIcon, PopcornWrapIcon, WashiTape } from '../components/ScrapbookArt';
import type { PlannerRoute, PlannerState } from '../types';

interface CoverViewProps {
  cover: PlannerState['cover'];
  onChange: (next: PlannerState['cover']) => void;
  onNavigate: (route: PlannerRoute) => void;
}

export const CoverView: React.FC<CoverViewProps> = ({ cover, onChange, onNavigate }) => (
  <div className="relative mx-auto flex min-h-[78vh] max-w-4xl flex-col items-center justify-center px-4 py-8 text-center">
    {/* Decorative corner washi tapes */}
    <WashiTape variant="pink" className="absolute left-6 top-6 hidden w-36 -rotate-6 sm:block" />
    <WashiTape variant="yellow" className="absolute right-8 top-8 hidden w-32 rotate-6 sm:block" />

    {/* Floating scrapbook doodles */}
    <Star className="absolute left-6 top-44 hidden h-8 w-8 -rotate-12 text-ink sm:block" fill="#F6D33D" strokeWidth={2} />
    <Sparkles className="absolute right-10 top-40 hidden h-8 w-8 text-forest sm:block" strokeWidth={2} />
    <Heart className="absolute right-6 top-64 hidden h-8 w-8 rotate-12 text-ink sm:block" fill="#D97DA9" strokeWidth={2} />
    <Flower2 className="absolute bottom-24 left-10 hidden h-10 w-10 text-pink-deep sm:block" strokeWidth={1.8} />
    <div className="pointer-events-none absolute bottom-20 right-8 hidden rotate-6 sm:block">
      <PopcornWrapIcon className="h-24 w-24" />
    </div>
    <div className="pointer-events-none absolute bottom-44 left-12 hidden -rotate-6 sm:block">
      <MiniCameraIcon className="h-14 w-16" />
    </div>

    {/* Polaroid clapper frame */}
    <div className="relative mb-6 -rotate-2 rounded-md border border-ink/10 bg-white p-4 pb-8 shadow-polaroid transition-transform hover:rotate-0">
      <div className="flex h-44 w-64 flex-col items-center justify-center rounded-sm bg-blush sm:h-52 sm:w-80">
        <div
          className="h-6 w-40 -rotate-3 rounded-t-sm border-2 border-ink"
          style={{
            backgroundImage:
              'repeating-linear-gradient(-55deg, #1A1D21 0px, #1A1D21 12px, #FFFFFF 12px, #FFFFFF 22px)',
          }}
        />
        <div className="grid w-40 grid-cols-2 rounded-b-lg border-2 border-ink bg-ink p-3 text-paper">
          <div className="border-r border-paper/40 pr-2 text-center">
            <div className="font-ui text-[10px] text-butter-bright">SCENE</div>
            <div className="font-display text-lg text-white">2027</div>
          </div>
          <div className="pl-2 text-center">
            <div className="font-ui text-[10px] text-butter-bright">TAKE</div>
            <div className="font-display text-lg text-white">1</div>
          </div>
        </div>
      </div>
      <p className="mt-3 font-hand text-base text-ink-soft">Lights · Camera · 2027!</p>
    </div>

    {/* Main titles */}
    <p className="font-hand text-lg text-ink sm:text-xl">✦ the cinema planner ✦</p>
    <h1 className="title-shadow-yellow mt-1 -rotate-2 text-6xl leading-none sm:text-7xl lg:text-8xl">
      2027
    </h1>
    <p className="mt-4 font-tamil text-xl font-semibold text-forest sm:text-2xl">
      வெற்றியின் திரைக்கதை
    </p>
    <p className="mt-1 font-hand text-base text-ink-muted sm:text-lg">
      a year written like a blockbuster — one scene at a time
    </p>

    {/* Interactive Production Clapperboard */}
    <div className="mt-6 -rotate-2 transition-transform hover:rotate-0">
      <Clapperboard
        editableTitle
        editableDirector
        topLeftValue={cover.productionTitle}
        bottomLeftValue={cover.directorName}
        bottomRightValue={cover.roll}
        onTitleChange={(productionTitle) => onChange({ ...cover, productionTitle })}
        onDirectorChange={(directorName) => onChange({ ...cover, directorName })}
      />
    </div>

    {/* Quick jump actions */}
    <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
      <button
        type="button"
        onClick={() => onNavigate({ view: 'month', month: 1, tab: 'chapter' })}
        className="scrap-card inline-flex items-center gap-2 bg-butter-bright px-5 py-2.5 font-ui text-sm font-semibold text-ink transition-transform hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-ink"
      >
        Open Chapter 01 · January
        <ArrowRight className="h-4 w-4" />
      </button>
      <button
        type="button"
        onClick={() => onNavigate({ view: 'vision' })}
        className="scrap-card-soft inline-flex items-center gap-2 bg-white px-4 py-2.5 font-ui text-sm font-medium text-ink transition-colors hover:bg-sky-soft focus-visible:outline focus-visible:outline-2 focus-visible:outline-ink"
      >
        Vision Board
      </button>
      <button
        type="button"
        onClick={() => onNavigate({ view: 'year' })}
        className="scrap-card-soft inline-flex items-center gap-2 bg-white px-4 py-2.5 font-ui text-sm font-medium text-ink transition-colors hover:bg-sage focus-visible:outline focus-visible:outline-2 focus-visible:outline-ink"
      >
        2027 at a glance
      </button>
    </div>
  </div>
);
