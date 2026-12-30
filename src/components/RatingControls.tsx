import React from 'react';
import { Heart, Star } from 'lucide-react';

export const MOODS = [
  { value: 1, label: 'Rough', color: '#E8C5B8', face: '😞' },
  { value: 2, label: 'Meh', color: '#F0DEC2', face: '😐' },
  { value: 3, label: 'Okay', color: '#FAE9A0', face: '🙂' },
  { value: 4, label: 'Good', color: '#F2C6DC', face: '😄' },
  { value: 5, label: 'Amazing', color: '#CFE7D3', face: '🤩' },
];

interface RatingProps {
  value: number;
  max?: number;
  onChange: (next: number) => void;
  label: string;
}

export const HeartRating: React.FC<RatingProps> = ({ value, max = 5, onChange, label }) => (
  <div className="inline-flex items-center gap-1" role="group" aria-label={label}>
    {Array.from({ length: max }, (_, idx) => {
      const filled = idx < value;
      return (
        <button
          key={idx}
          type="button"
          onClick={() => onChange(idx + 1 === value ? idx : idx + 1)}
          aria-label={`${label} ${idx + 1} of ${max}`}
          className="rounded p-0.5 transition-transform hover:scale-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-ink"
        >
          <Heart
            className="h-4 w-4 transition-colors"
            strokeWidth={2}
            color={filled ? '#E97A50' : '#D5A996'}
            fill={filled ? '#E97A50' : 'transparent'}
          />
        </button>
      );
    })}
  </div>
);

export const StarRating: React.FC<RatingProps & { size?: 'sm' | 'lg' }> = ({
  value,
  max = 5,
  onChange,
  label,
  size = 'sm',
}) => {
  const iconCls = size === 'lg' ? 'h-7 w-7' : 'h-4 w-4';
  return (
    <div className="inline-flex items-center gap-1" role="group" aria-label={label}>
      {Array.from({ length: max }, (_, idx) => {
        const filled = idx < value;
        return (
          <button
            key={idx}
            type="button"
            onClick={() => onChange(idx + 1 === value ? idx : idx + 1)}
            aria-label={`${label} ${idx + 1} of ${max}`}
            className="rounded p-0.5 transition-transform hover:scale-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-ink"
          >
            <Star
              className={`${iconCls} transition-colors`}
              strokeWidth={1.8}
              color={filled ? '#1A1D21' : '#D8B94A'}
              fill={filled ? '#F6D33D' : 'transparent'}
            />
          </button>
        );
      })}
    </div>
  );
};

export const MoodPicker: React.FC<{ value: number; onChange: (next: number) => void; size?: 'sm' | 'lg' }> = ({
  value,
  onChange,
  size = 'sm',
}) => (
  <div className="inline-flex items-center gap-1" role="group" aria-label="Mood selector">
    {MOODS.map((m) => {
      const active = value === m.value;
      return (
        <button
          key={m.value}
          type="button"
          title={m.label}
          aria-label={`Mood: ${m.label}`}
          aria-pressed={active}
          onClick={() => onChange(active ? 0 : m.value)}
          className={`flex items-center justify-center rounded-full border transition-[transform,opacity] focus-visible:outline focus-visible:outline-2 focus-visible:outline-ink ${
            size === 'lg' ? 'h-10 w-10 text-xl' : 'h-6 w-6 text-sm'
          } ${
            active
              ? 'scale-110 border-ink bg-butter shadow-scrap-sm opacity-100'
              : 'border-transparent opacity-55 hover:opacity-90'
          }`}
        >
          <span role="img" aria-hidden="true">
            {m.face}
          </span>
        </button>
      );
    })}
  </div>
);

export const TenStepBar: React.FC<{
  value: number;
  onChange: (next: number) => void;
  numbered?: boolean;
  label: string;
}> = ({ value, onChange, numbered = false, label }) => (
  <div className="grid grid-cols-10 gap-1" role="group" aria-label={label}>
    {Array.from({ length: 10 }, (_, idx) => {
      const step = idx + 1;
      const active = step <= value;
      const color =
        numbered
          ? idx < 3
            ? '#F2C6DC'
            : idx < 7
            ? '#FAE9A0'
            : '#CFE7D3'
          : active
          ? '#1D7D4E'
          : '#FFFFFF';
      return (
        <button
          key={step}
          type="button"
          onClick={() => onChange(value === step ? step - 1 : step)}
          aria-label={`${label} ${step * 10}%`}
          className={`flex h-7 items-center justify-center rounded border-2 border-ink font-ui text-xs font-semibold transition-transform hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-ink ${
            numbered
              ? active
                ? 'ring-2 ring-ink ring-offset-1 opacity-100'
                : 'opacity-55 hover:opacity-90'
              : active
              ? 'text-white'
              : 'bg-white text-ink-muted hover:bg-butter/40'
          }`}
          style={{ backgroundColor: color }}
        >
          {numbered ? step : ''}
        </button>
      );
    })}
  </div>
);
