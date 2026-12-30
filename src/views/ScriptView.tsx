import React from 'react';
import { Heart, Star } from 'lucide-react';
import { PageFooter, PageHeader } from '../components/PageHeader';
import { MegaphoneIcon, WashiTape } from '../components/ScrapbookArt';
import type { PlannerState } from '../types';

interface ScriptViewProps {
  script: PlannerState['script2027'];
  onChange: (next: PlannerState['script2027']) => void;
}

export const ScriptView: React.FC<ScriptViewProps> = ({ script, onChange }) => {
  const acts: { key: keyof PlannerState['script2027']; title: string; sub: string; bg: string }[] = [
    { key: 'act1Health', title: 'Act I', sub: 'health & body', bg: '#CFE7D3' },
    { key: 'act2Career', title: 'Act II', sub: 'career & craft', bg: '#A8D5E4' },
    { key: 'act3Money', title: 'Act III', sub: 'money & freedom', bg: '#FAE9A0' },
    { key: 'climaxJoy', title: 'Climax', sub: 'love, friends & joy', bg: '#F7ECE7' },
  ];

  return (
    <div>
      <PageHeader
        icon={<MegaphoneIcon className="h-11 w-14" />}
        title="The 2027 Script"
        tamil="என் இலக்குகள்"
        subtitle="vision & goals"
      />

      {/* Top polaroid + Rules on set sticky note */}
      <div className="mb-6 grid grid-cols-1 items-center gap-6 md:grid-cols-5">
        <div className="flex justify-center md:col-span-3">
          <div className="-rotate-2 rounded-md border border-ink/10 bg-white p-4 pb-6 shadow-polaroid">
            <div className="flex h-36 w-64 items-center justify-center rounded-sm bg-sky sm:h-40 sm:w-80">
              <MegaphoneIcon className="h-24 w-32" />
            </div>
            <p className="mt-2.5 text-center font-hand text-base text-ink">director's cut: me ✦</p>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-xs rotate-2 md:col-span-2">
          <WashiTape variant="blue" className="absolute -top-3 left-1/2 h-4 w-20 -translate-x-1/2" />
          <Star className="absolute -right-3 -top-4 h-7 w-7 text-ink" fill="#F6D33D" strokeWidth={2} />
          <div className="scrap-card bg-butter p-5">
            <h2 className="font-hand text-lg font-bold text-ink">Rules on set:</h2>
            <ol className="mt-2 space-y-1.5 font-hand text-base text-ink">
              <li>1. show up</li>
              <li>2. do the take</li>
              <li>3. enjoy the film</li>
            </ol>
          </div>
        </div>
      </div>

      {/* Logline card */}
      <div className="relative mb-6">
        <Heart className="absolute -left-2 -top-3 h-7 w-7 -rotate-12 text-ink" fill="#D97DA9" strokeWidth={2} />
        <WashiTape variant="pink" className="absolute -top-3 right-10 h-4 w-24 rotate-2" />
        <div className="scrap-card bg-white p-4 sm:p-5">
          <label htmlFor="logline-input" className="block font-hand text-base font-bold text-forest">
            logline — my year in one sentence
          </label>
          <textarea
            id="logline-input"
            rows={2}
            value={script.logline}
            onChange={(e) => onChange({ ...script, logline: e.target.value })}
            placeholder="Write the one sentence that defines your 2027..."
            className="ruled-paper mt-1 w-full resize-none bg-transparent font-hand text-base text-ink placeholder:text-ink-muted/60 focus:outline-none"
          />
        </div>
      </div>

      {/* Act I-III & Climax Grid */}
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {acts.map((act) => (
          <div key={act.key} className="scrap-card-soft p-4 sm:p-5" style={{ backgroundColor: act.bg }}>
            <h2 className="font-hand text-lg text-ink">
              <span className="font-display text-base">{act.title}</span> — {act.sub}
            </h2>
            <textarea
              rows={5}
              value={script[act.key]}
              onChange={(e) => onChange({ ...script, [act.key]: e.target.value })}
              placeholder={`Write your ${act.sub} vision...`}
              aria-label={`${act.title} ${act.sub}`}
              className="ruled-paper mt-2 w-full resize-none bg-transparent font-hand text-base text-ink placeholder:text-ink-muted/60 focus:outline-none"
            />
          </div>
        ))}
      </div>

      <PageFooter rightLabel="the script" />
    </div>
  );
};
