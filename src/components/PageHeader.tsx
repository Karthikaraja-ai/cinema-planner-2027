import React from 'react';

interface PageHeaderProps {
  icon?: React.ReactNode;
  title: string;
  tamil?: string;
  subtitle?: string;
}

export const PageHeader: React.FC<PageHeaderProps> = ({ icon, title, tamil, subtitle }) => (
  <header className="mb-5">
    <div className="flex flex-wrap items-end justify-between gap-3">
      <div className="flex items-center gap-3">
        {icon && <div className="shrink-0">{icon}</div>}
        <h1 className="title-shadow-pink text-2xl sm:text-3xl lg:text-4xl">{title}</h1>
      </div>
      {(tamil || subtitle) && (
        <div className="text-right leading-tight">
          {tamil && <div className="font-tamil text-base font-semibold text-forest sm:text-lg">{tamil}</div>}
          {subtitle && <div className="font-hand text-sm text-ink-muted sm:text-base">{subtitle}</div>}
        </div>
      )}
    </div>
    <div className="wavy-divider mt-3 opacity-80" />
  </header>
);

export const PageFooter: React.FC<{ rightLabel: string }> = ({ rightLabel }) => (
  <footer className="mt-8 flex items-center justify-between border-t border-ink/10 pt-3 font-hand text-xs text-ink-muted sm:text-sm">
    <span>✿ cinema planner 2027</span>
    <span>{rightLabel} ✿</span>
  </footer>
);
