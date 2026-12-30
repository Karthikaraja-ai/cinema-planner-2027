import React, { useEffect, useRef, useState } from 'react';
import { Eraser, ImagePlus, Trash2 } from 'lucide-react';
import { PageFooter, PageHeader } from '../components/PageHeader';
import { MegaphoneIcon, WashiTape } from '../components/ScrapbookArt';
import type { MonthMeta } from '../data/months';
import type { MonthDataState } from '../types';

interface DirectorsNotebookViewProps {
  meta: MonthMeta;
  data: MonthDataState;
  onChange: (updater: (prev: MonthDataState) => MonthDataState) => void;
}

const COLORS = ['#1A1D21', '#1D7D4E', '#E97A50', '#D97DA9', '#2563EB'];

export const DirectorsNotebookView: React.FC<DirectorsNotebookViewProps> = ({
  meta,
  data,
  onChange,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [drawing, setDrawing] = useState(false);
  const [color, setColor] = useState(COLORS[0]);

  // Restore saved sketch into canvas on month change
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    if (data.notebook.sketchDataUrl) {
      const img = new Image();
      img.onload = () => ctx.drawImage(img, 0, 0);
      img.src = data.notebook.sketchDataUrl;
    }
  }, [meta.index]);

  const getCoords = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const scaleX = e.currentTarget.width / rect.width;
    const scaleY = e.currentTarget.height / rect.height;
    return {
      x: (e.clientX - rect.left) * scaleX,
      y: (e.clientY - rect.top) * scaleY,
    };
  };

  const handleDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    canvas.setPointerCapture(e.pointerId);
    const { x, y } = getCoords(e);
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.strokeStyle = color;
    ctx.lineWidth = 3;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    setDrawing(true);
  };

  const handleMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!drawing || !canvasRef.current) return;
    const ctx = canvasRef.current.getContext('2d');
    if (!ctx) return;
    const { x, y } = getCoords(e);
    ctx.lineTo(x, y);
    ctx.stroke();
  };

  const handleUp = () => {
    if (!drawing || !canvasRef.current) return;
    setDrawing(false);
    const url = canvasRef.current.toDataURL('image/png');
    onChange((prev) => ({ ...prev, notebook: { ...prev.notebook, sketchDataUrl: url } }));
  };

  const clearSketch = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    onChange((prev) => ({ ...prev, notebook: { ...prev.notebook, sketchDataUrl: undefined } }));
  };

  const handleTicketUpload = (file?: File) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      onChange((prev) => ({
        ...prev,
        notebook: { ...prev.notebook, ticketImage: String(reader.result) },
      }));
    };
    reader.readAsDataURL(file);
  };

  return (
    <div>
      <PageHeader
        icon={<MegaphoneIcon className="h-11 w-14" />}
        title="Director's Notebook"
        tamil="என் எண்ணங்கள்"
        subtitle="sketch · stick · scribble"
      />

      {/* Dotted sketch & photo area */}
      <div className="relative mb-6">
        <WashiTape variant="yellow" className="absolute -top-3 left-10 h-5 w-24 -rotate-6" />
        <WashiTape variant="pink" className="absolute -top-3 right-10 h-5 w-24 rotate-6" />

        <div className="dot-grid overflow-hidden rounded-xl border-2 border-dashed border-ink p-3">
          {/* Toolbar */}
          <div className="mb-2 flex flex-wrap items-center justify-between gap-2 border-b border-ink/10 pb-2">
            <div className="flex items-center gap-1.5">
              {COLORS.map((c) => (
                <button
                  key={c}
                  type="button"
                  aria-label={`Select ink color ${c}`}
                  onClick={() => setColor(c)}
                  className={`h-6 w-6 rounded-full border-2 ${
                    color === c ? 'scale-110 border-ink ring-2 ring-butter-bright' : 'border-ink/40'
                  }`}
                  style={{ backgroundColor: c }}
                />
              ))}
            </div>

            <div className="flex items-center gap-2">
              <label className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-ink bg-white px-2.5 py-1 font-ui text-xs text-ink hover:bg-sky-soft">
                <ImagePlus className="h-3.5 w-3.5" />
                Stick photo/ticket
                <input
                  type="file"
                  accept="image/*"
                  className="sr-only"
                  onChange={(e) => handleTicketUpload(e.target.files?.[0])}
                />
              </label>
              <button
                type="button"
                onClick={clearSketch}
                className="inline-flex items-center gap-1 rounded-full border border-ink bg-white px-2.5 py-1 font-ui text-xs text-ink hover:bg-pink/50"
              >
                <Eraser className="h-3.5 w-3.5" />
                Clear sketch
              </button>
            </div>
          </div>

          {data.notebook.ticketImage && (
            <div className="relative mb-3 inline-block rounded-md border border-ink/20 bg-white p-2 shadow-sm">
              <img
                src={data.notebook.ticketImage}
                alt="Attached ticket or photo"
                className="max-h-40 rounded object-contain"
              />
              <button
                type="button"
                aria-label="Remove attached photo"
                onClick={() =>
                  onChange((prev) => ({ ...prev, notebook: { ...prev.notebook, ticketImage: undefined } }))
                }
                className="absolute right-1 top-1 rounded-full border border-ink bg-white p-1 hover:bg-pink"
              >
                <Trash2 className="h-3 w-3" />
              </button>
            </div>
          )}

          <canvas
            ref={canvasRef}
            width={880}
            height={280}
            onPointerDown={handleDown}
            onPointerMove={handleMove}
            onPointerUp={handleUp}
            onPointerLeave={handleUp}
            className="h-56 w-full cursor-crosshair touch-none rounded-lg sm:h-72"
            aria-label="Drawing canvas"
          />
          <p className="mt-1 text-center font-hand text-xs text-ink-muted">
            draw this month's best scene right here with mouse or touch
          </p>
        </div>
      </div>

      {/* Lined thoughts area */}
      <div className="scrap-card bg-white p-5">
        <label htmlFor={`nb-${meta.index}`} className="block font-hand text-base font-bold text-forest">
          thoughts, ideas, dialogues I loved…
        </label>
        <textarea
          id={`nb-${meta.index}`}
          rows={10}
          value={data.notebook.notes}
          onChange={(e) =>
            onChange((prev) => ({ ...prev, notebook: { ...prev.notebook, notes: e.target.value } }))
          }
          placeholder="Quotes, movie lines, late-night brainstorms..."
          className="ruled-paper mt-2 w-full resize-y bg-transparent font-hand text-lg text-ink focus:outline-none"
        />
      </div>

      <PageFooter rightLabel={`${meta.name} notebook`} />
    </div>
  );
};
