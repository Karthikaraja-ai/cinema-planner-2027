import React from 'react';
import { ImagePlus, Trash2 } from 'lucide-react';
import { PageFooter } from '../components/PageHeader';
import { WashiTape } from '../components/ScrapbookArt';
import type { VisionSlot } from '../types';

interface VisionBoardViewProps {
  slots: VisionSlot[];
  onChange: (next: VisionSlot[]) => void;
}

function resizeImageToDataUrl(file: File, maxW = 540): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const scale = Math.min(1, maxW / img.width);
        const canvas = document.createElement('canvas');
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        const ctx = canvas.getContext('2d');
        if (!ctx) return reject(new Error('Canvas unavailable'));
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL('image/jpeg', 0.72));
      };
      img.onerror = reject;
      img.src = String(reader.result);
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

export const VisionBoardView: React.FC<VisionBoardViewProps> = ({ slots, onChange }) => {
  const handleUpload = async (id: number, file?: File) => {
    if (!file) return;
    try {
      const dataUrl = await resizeImageToDataUrl(file);
      onChange(slots.map((s) => (s.id === id ? { ...s, imageDataUrl: dataUrl } : s)));
    } catch {
      // ignore invalid image
    }
  };

  return (
    <div>
      <header className="mb-6 text-center">
        <h1 className="title-shadow-forest text-3xl sm:text-5xl">Vision Board</h1>
        <p className="mt-2 font-ui text-base text-ink">
          2027 · <span className="font-tamil font-semibold text-forest">என் கனவுகள்</span>
        </p>
        <p className="mt-1 font-hand text-sm text-ink-muted">
          Click any frame to add a photo or write your dream caption. Everything saves automatically.
        </p>
      </header>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {slots.map((slot, idx) => (
          <div
            key={slot.id}
            className="group relative flex min-h-[240px] flex-col overflow-hidden rounded-xl border-2 border-dashed border-ink/35 bg-white p-3 transition-transform hover:-translate-y-0.5 hover:border-ink"
            style={{
              backgroundColor: slot.imageDataUrl ? '#FFFFFF' : `${slot.accent}28`,
            }}
          >
            {idx % 3 === 1 && (
              <WashiTape
                variant={idx === 1 ? 'pink' : 'yellow'}
                className="absolute -top-2.5 left-1/2 h-4 w-20 -translate-x-1/2 -rotate-2"
              />
            )}

            <div className="relative flex flex-1 items-center justify-center overflow-hidden rounded-lg bg-white/80">
              {slot.imageDataUrl ? (
                <>
                  <img
                    src={slot.imageDataUrl}
                    alt={slot.caption || `Vision ${slot.id}`}
                    className="h-44 w-full object-cover"
                  />
                  <button
                    type="button"
                    aria-label={`Remove image from slot ${slot.id}`}
                    onClick={() =>
                      onChange(slots.map((s) => (s.id === slot.id ? { ...s, imageDataUrl: undefined } : s)))
                    }
                    className="absolute right-2 top-2 rounded-full border border-ink bg-white/95 p-1.5 text-ink opacity-90 shadow-sm hover:bg-pink focus-visible:outline focus-visible:outline-2 focus-visible:outline-ink"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </>
              ) : (
                <label className="flex h-44 w-full cursor-pointer flex-col items-center justify-center gap-2 text-ink-muted transition-colors hover:text-ink">
                  <ImagePlus className="h-7 w-7" strokeWidth={1.6} />
                  <span className="font-hand text-sm">Add photo · dream #{slot.id}</span>
                  <input
                    type="file"
                    accept="image/*"
                    className="sr-only"
                    onChange={(e) => handleUpload(slot.id, e.target.files?.[0])}
                  />
                </label>
              )}
            </div>

            <input
              type="text"
              value={slot.caption}
              onChange={(e) =>
                onChange(slots.map((s) => (s.id === slot.id ? { ...s, caption: e.target.value } : s)))
              }
              placeholder="Write dream caption..."
              aria-label={`Vision caption ${slot.id}`}
              className="mt-2.5 w-full border-b border-dashed border-ink/25 bg-transparent px-1 py-1 text-center font-hand text-sm text-ink placeholder:text-ink-muted/70 focus:border-ink focus:outline-none"
            />
          </div>
        ))}
      </div>

      <PageFooter rightLabel="vision board" />
    </div>
  );
};
