import React from 'react';
import type { MonthMeta } from '../data/months';

interface WashiTapeProps {
  variant?: 'pink' | 'yellow' | 'blue';
  className?: string;
}

export const WashiTape: React.FC<WashiTapeProps> = ({ variant = 'pink', className = '' }) => {
  const cls = variant === 'yellow' ? 'washi-yellow' : variant === 'blue' ? 'washi-blue' : 'washi-pink';
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none h-5 w-24 select-none shadow-sm ${cls} ${className}`}
    />
  );
};

interface ClapperboardProps {
  topLeftLabel?: string;
  topLeftValue?: string;
  bottomLeftLabel?: string;
  bottomLeftValue?: string;
  bottomRightLabel?: string;
  bottomRightValue?: string;
  editableDirector?: boolean;
  onDirectorChange?: (v: string) => void;
  editableTitle?: boolean;
  onTitleChange?: (v: string) => void;
  className?: string;
}

export const Clapperboard: React.FC<ClapperboardProps> = ({
  topLeftLabel = 'PRODUCTION',
  topLeftValue = 'My Life · The Movie',
  bottomLeftLabel = 'DIRECTOR',
  bottomLeftValue = '',
  bottomRightLabel = 'ROLL',
  bottomRightValue = '2027',
  editableDirector = false,
  onDirectorChange,
  editableTitle = false,
  onTitleChange,
  className = '',
}) => (
  <div className={`w-full max-w-[340px] select-none ${className}`}>
    {/* Hinged top bar */}
    <div
      className="h-7 w-full -rotate-2 overflow-hidden rounded-t-md border-2 border-ink bg-ink shadow-sm"
      style={{
        backgroundImage:
          'repeating-linear-gradient(-60deg, #1A1D21 0px, #1A1D21 18px, #FAF7F0 18px, #FAF7F0 32px)',
      }}
    />
    {/* Slate body */}
    <div className="rounded-b-xl border-2 border-ink bg-ink px-4 py-3 text-paper shadow-scrap">
      <div className="border-b border-dashed border-paper/35 pb-2">
        <div className="font-ui text-[10px] tracking-wider text-butter-bright">{topLeftLabel}</div>
        {editableTitle ? (
          <input
            type="text"
            value={topLeftValue}
            onChange={(e) => onTitleChange?.(e.target.value)}
            placeholder="My Life · The Movie"
            aria-label={topLeftLabel}
            className="w-full bg-transparent font-hand text-base text-paper placeholder:text-paper/40 focus:outline-none"
          />
        ) : (
          <div className="font-hand text-base text-paper">{topLeftValue}</div>
        )}
      </div>
      <div className="mt-2 grid grid-cols-3 gap-2">
        <div className="col-span-2">
          <div className="font-ui text-[10px] tracking-wider text-butter-bright">{bottomLeftLabel}</div>
          {editableDirector ? (
            <input
              type="text"
              value={bottomLeftValue}
              onChange={(e) => onDirectorChange?.(e.target.value)}
              placeholder="Write your name..."
              aria-label={bottomLeftLabel}
              className="w-full border-b border-paper/40 bg-transparent font-hand text-base text-paper placeholder:text-paper/40 focus:border-butter-bright focus:outline-none"
            />
          ) : (
            <div className="font-hand text-base text-paper">{bottomLeftValue}</div>
          )}
        </div>
        <div>
          <div className="font-ui text-[10px] tracking-wider text-butter-bright">{bottomRightLabel}</div>
          <div className="font-hand text-base text-paper">{bottomRightValue}</div>
        </div>
      </div>
    </div>
  </div>
);

export const FilmstripHeader: React.FC<{ title: string; subtitle?: string; right?: React.ReactNode }> = ({
  title,
  subtitle,
  right,
}) => (
  <div className="relative overflow-hidden rounded-xl border-2 border-ink bg-ink text-paper shadow-scrap-sm">
    <div className="filmstrip-holes h-2.5 w-full opacity-90" />
    <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5">
      <div className="flex flex-wrap items-baseline gap-2.5">
        <span className="font-display text-lg text-butter-bright sm:text-xl">{title}</span>
        {subtitle && <span className="font-hand text-sm text-paper/90 sm:text-base">{subtitle}</span>}
      </div>
      {right && <div className="font-tamil text-sm font-medium text-pink sm:text-base">{right}</div>}
    </div>
    <div className="filmstrip-holes h-2.5 w-full opacity-90" />
  </div>
);

export const MonthMotifIcon: React.FC<{ motif: MonthMeta['motif']; className?: string }> = ({
  motif,
  className = 'h-28 w-40',
}) => {
  switch (motif) {
    case 'boat':
      return (
        <svg viewBox="0 0 180 120" className={className} fill="none" stroke="#1A1D21" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="48" cy="30" r="14" fill="#F6D33D" />
          <path d="M92 22V74" />
          <path d="M92 24L60 72H92Z" fill="#F2C6DC" />
          <path d="M92 32L122 72H92Z" fill="#FFFFFF" />
          <path d="M46 74H136L122 92H60L46 74Z" fill="#E97A50" />
          <path d="M26 98C42 90 58 106 74 98C90 90 106 106 122 98C138 90 150 100 158 98" stroke="#A8D5E4" strokeWidth="4" />
          <path d="M30 108C46 100 62 114 78 108C94 102 110 114 126 108C142 102 152 110 156 108" strokeWidth="3" />
        </svg>
      );
    case 'compass':
      return (
        <svg viewBox="0 0 180 120" className={className} fill="none" stroke="#1A1D21" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="90" cy="60" r="40" fill="#FFFFFF" />
          <circle cx="90" cy="60" r="32" fill="#A8D5E4" strokeWidth="2" />
          <polygon points="90,26 100,60 90,94 80,60" fill="#F2C6DC" />
          <polygon points="90,26 96,60 90,60 84,60" fill="#E97A50" />
          <circle cx="90" cy="60" r="5" fill="#F6D33D" />
        </svg>
      );
    case 'sunset':
      return (
        <svg viewBox="0 0 180 120" className={className} fill="none" stroke="#1A1D21" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M40 82A50 50 0 0 1 140 82Z" fill="#F6D33D" />
          <path d="M22 82H158" />
          <path d="M42 94H138" stroke="#E97A50" />
          <path d="M62 106H118" stroke="#D97DA9" />
          <path d="M36 42C44 34 52 42 58 34" />
          <path d="M126 36C134 28 142 36 148 28" />
        </svg>
      );
    case 'cpu':
      return (
        <svg viewBox="0 0 180 120" className={className} fill="none" stroke="#1A1D21" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
          <rect x="54" y="28" width="72" height="64" rx="10" fill="#FAE9A0" />
          <rect x="70" y="44" width="40" height="32" rx="6" fill="#F2C6DC" />
          <path d="M72 28V16M90 28V16M108 28V16M72 92V104M90 92V104M108 92V104" />
          <path d="M54 48H42M54 72H42M126 48H138M126 72H138" />
          <circle cx="90" cy="60" r="6" fill="#1D7D4E" />
        </svg>
      );
    case 'road':
      return (
        <svg viewBox="0 0 180 120" className={className} fill="none" stroke="#1A1D21" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="90" cy="36" r="16" fill="#F6D33D" />
          <path d="M76 58L24 108H156L104 58Z" fill="#3E4247" />
          <path d="M90 66V74M90 82V92M90 100V106" stroke="#FAE9A0" strokeWidth="4" />
          <path d="M18 58H162" />
        </svg>
      );
    case 'wave':
      return (
        <svg viewBox="0 0 180 120" className={className} fill="none" stroke="#1A1D21" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M26 78C40 42 74 34 86 58C98 82 132 74 154 44V98H26Z" fill="#A8D5E4" />
          <path d="M24 92C44 82 64 102 84 92C104 82 124 102 156 92" stroke="#1D7D4E" strokeWidth="4" />
          <circle cx="136" cy="28" r="11" fill="#F6D33D" />
        </svg>
      );
    case 'umbrella':
      return (
        <svg viewBox="0 0 180 120" className={className} fill="none" stroke="#1A1D21" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M40 64A50 44 0 0 1 140 64Z" fill="#F2C6DC" />
          <path d="M90 20V92C90 100 76 100 76 92" />
          <path d="M52 28L46 40M126 24L120 36M30 58L24 70M152 54L146 66" stroke="#1D7D4E" strokeWidth="3" />
        </svg>
      );
    case 'flame':
      return (
        <svg viewBox="0 0 180 120" className={className} fill="none" stroke="#1A1D21" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M92 18C124 44 134 68 118 92C104 110 74 110 60 90C46 68 62 46 74 36C74 52 86 52 88 44C90 36 88 26 92 18Z" fill="#E97A50" />
          <path d="M92 52C106 66 108 82 98 94C88 102 74 96 72 84C70 72 82 64 92 52Z" fill="#F6D33D" />
        </svg>
      );
    case 'mountain':
      return (
        <svg viewBox="0 0 180 120" className={className} fill="none" stroke="#1A1D21" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
          <polygon points="22,96 72,30 122,96" fill="#CFE7D3" />
          <polygon points="82,96 122,42 162,96" fill="#A8D5E4" />
          <polygon points="58,48 72,30 86,48 78,52 72,44 66,52" fill="#FFFFFF" />
          <circle cx="142" cy="26" r="10" fill="#F6D33D" />
        </svg>
      );
    case 'anchor':
      return (
        <svg viewBox="0 0 180 120" className={className} fill="none" stroke="#1A1D21" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="90" cy="26" r="9" fill="#F6D33D" />
          <path d="M90 35V98" />
          <path d="M68 50H112" />
          <path d="M48 72C48 94 70 104 90 104C110 104 132 94 132 72" />
          <path d="M42 78L48 68L56 78M124 78L132 68L138 78" />
        </svg>
      );
    case 'cloud':
      return (
        <svg viewBox="0 0 180 120" className={className} fill="none" stroke="#1A1D21" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M52 78H132C146 78 154 66 148 54C144 46 134 44 128 46C124 30 104 22 88 32C78 28 66 36 66 48C50 46 38 58 42 70C44 76 48 78 52 78Z" fill="#FFFFFF" />
          <polygon points="94,76 78,94 92,94 84,110 108,88 94,88" fill="#F6D33D" />
        </svg>
      );
    case 'coffee':
    default:
      return (
        <svg viewBox="0 0 180 120" className={className} fill="none" stroke="#1A1D21" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M54 54H116V86C116 98 106 106 94 106H76C64 106 54 98 54 86Z" fill="#FAE9A0" />
          <path d="M116 62H128C136 62 138 78 128 82H116" />
          <path d="M44 108H126" />
          <path d="M72 42C68 34 76 30 72 22M92 42C88 34 96 30 92 22" stroke="#E97A50" />
        </svg>
      );
  }
};

export const MiniCameraIcon: React.FC<{ className?: string }> = ({ className = 'h-10 w-10' }) => (
  <svg viewBox="0 0 64 56" className={className} fill="none" stroke="#1A1D21" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="20" cy="14" r="8" fill="#F2C6DC" />
    <circle cx="34" cy="14" r="8" fill="#F2C6DC" />
    <rect x="10" y="22" width="32" height="24" rx="6" fill="#4BA86E" />
    <polygon points="42,29 56,22 56,46 42,39" fill="#F6D33D" />
    <circle cx="26" cy="34" r="4" fill="#FAF7F0" />
  </svg>
);

export const PopcornWrapIcon: React.FC<{ className?: string }> = ({ className = 'h-24 w-24' }) => (
  <svg viewBox="0 0 120 120" className={className} fill="none" stroke="#1A1D21" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="42" cy="38" r="13" fill="#FFFFFF" />
    <circle cx="60" cy="28" r="15" fill="#FFFFFF" />
    <circle cx="78" cy="38" r="13" fill="#FFFFFF" />
    <circle cx="52" cy="46" r="11" fill="#FFFFFF" />
    <circle cx="70" cy="46" r="11" fill="#FFFFFF" />
    <polygon points="30,48 90,48 80,104 40,104" fill="#FFFFFF" />
    <path d="M44 48L48 104M60 48V104M76 48L72 104" stroke="#E97A50" strokeWidth="7" />
    <polygon points="30,48 90,48 80,104 40,104" fill="none" />
    <rect x="38" y="64" width="44" height="18" rx="4" fill="#F6D33D" />
    <text x="60" y="77" textAnchor="middle" fill="#1A1D21" fontSize="11" fontWeight="700" stroke="none" fontFamily="Fredoka, sans-serif">
      WRAP!
    </text>
  </svg>
);

export const MegaphoneIcon: React.FC<{ className?: string }> = ({ className = 'h-20 w-24' }) => (
  <svg viewBox="0 0 120 96" className={className} fill="none" stroke="#1A1D21" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
    <rect x="18" y="42" width="14" height="18" rx="3" fill="#F6D33D" />
    <path d="M32 42L82 22V80L32 60Z" fill="#E97A50" />
    <ellipse cx="82" cy="51" rx="8" ry="29" fill="#F2C6DC" />
    <path d="M42 64L48 82H38L34 62Z" fill="#F5EFE3" />
    <path d="M98 36C104 44 104 58 98 66M108 28C116 40 116 62 108 74" />
  </svg>
);

export const FilmTicketIcon: React.FC<{ className?: string }> = ({ className = 'h-8 w-14' }) => (
  <svg viewBox="0 0 64 36" className={className} fill="none" stroke="#1A1D21" strokeWidth="2.5" strokeLinejoin="round">
    <rect x="3" y="4" width="58" height="28" rx="4" fill="#1A1D21" />
    <rect x="10" y="10" width="19" height="16" rx="2" fill="#F2C6DC" />
    <rect x="35" y="10" width="19" height="16" rx="2" fill="#A8D5E4" />
    <circle cx="8" cy="6" r="1.2" fill="#FAF7F0" stroke="none" />
    <circle cx="16" cy="6" r="1.2" fill="#FAF7F0" stroke="none" />
    <circle cx="24" cy="6" r="1.2" fill="#FAF7F0" stroke="none" />
    <circle cx="32" cy="6" r="1.2" fill="#FAF7F0" stroke="none" />
    <circle cx="40" cy="6" r="1.2" fill="#FAF7F0" stroke="none" />
    <circle cx="48" cy="6" r="1.2" fill="#FAF7F0" stroke="none" />
    <circle cx="56" cy="6" r="1.2" fill="#FAF7F0" stroke="none" />
  </svg>
);
