import { useEffect, useRef, useState } from 'react';
import { Eraser, ImagePlus, Trash2 } from 'lucide-react';
import { createId } from '@/lib/storage';
import { DoodleImage, wellnessStore } from '@/lib/wellness';

const COLORS = ['#0f172a', '#ef4444', '#f59e0b', '#10b981', '#3b82f6', '#a855f7'];
const SIZES = [3, 6, 12];

export default function DoodlePad() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const drawingRef = useRef(false);
  const lastRef = useRef<{ x: number; y: number } | null>(null);
  const [color, setColor] = useState(COLORS[0]);
  const [size, setSize] = useState(SIZES[1]);
  const [gallery, setGallery] = useState<DoodleImage[]>(() => wellnessStore.doodles.load());

  useEffect(() => {
    wellnessStore.doodles.save(gallery);
  }, [gallery]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ratio = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    canvas.width = rect.width * ratio;
    canvas.height = rect.height * ratio;
    const ctx = canvas.getContext('2d');
    if (ctx) ctx.scale(ratio, ratio);
  }, []);

  const pos = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    return { x: e.clientX - rect.left, y: e.clientY - rect.top };
  };

  const startDraw = (e: React.PointerEvent<HTMLCanvasElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    drawingRef.current = true;
    lastRef.current = pos(e);
  };

  const moveDraw = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!drawingRef.current) return;
    const ctx = canvasRef.current?.getContext('2d');
    const last = lastRef.current;
    if (!ctx || !last) return;
    const p = pos(e);
    ctx.strokeStyle = color;
    ctx.lineWidth = size;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(last.x, last.y);
    ctx.lineTo(p.x, p.y);
    ctx.stroke();
    lastRef.current = p;
  };

  const endDraw = () => {
    drawingRef.current = false;
    lastRef.current = null;
  };

  const clearCanvas = () => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
  };

  const saveToGallery = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const exportCanvas = document.createElement('canvas');
    exportCanvas.width = canvas.width;
    exportCanvas.height = canvas.height;
    const ectx = exportCanvas.getContext('2d');
    if (!ectx) return;
    ectx.fillStyle = '#ffffff';
    ectx.fillRect(0, 0, exportCanvas.width, exportCanvas.height);
    ectx.drawImage(canvas, 0, 0);
    setGallery((prev) => [
      { id: createId(), dataUrl: exportCanvas.toDataURL('image/png'), createdAt: new Date().toISOString() },
      ...prev,
    ]);
    clearCanvas();
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-3">
        <div className="flex gap-1.5">
          {COLORS.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setColor(c)}
              aria-label={`Pick color ${c}`}
              aria-pressed={color === c}
              className={`h-9 w-9 rounded-full border transition ${color === c ? 'ring-2 ring-accent ring-offset-2 ring-offset-surface' : 'border-line'}`}
              style={{ backgroundColor: c }}
            />
          ))}
        </div>
        <div className="flex gap-1.5">
          {SIZES.map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setSize(s)}
              aria-label={`Brush size ${s}`}
              aria-pressed={size === s}
              className={`flex h-9 w-9 items-center justify-center rounded-xl border transition ${size === s ? 'border-accent bg-accent-soft' : 'border-line bg-surface hover:bg-surface-2'}`}
            >
              <span className="rounded-full bg-ink" style={{ width: s + 2, height: s + 2 }} />
            </button>
          ))}
        </div>
      </div>

      <canvas
        ref={canvasRef}
        onPointerDown={startDraw}
        onPointerMove={moveDraw}
        onPointerUp={endDraw}
        onPointerLeave={endDraw}
        className="h-56 w-full touch-none rounded-xl border border-line bg-white shadow-inner"
        aria-label="Doodle drawing pad"
      />

      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={clearCanvas}
          className="flex min-h-11 items-center gap-2 rounded-xl border border-line bg-surface px-4 text-sm font-semibold text-ink-soft transition hover:bg-surface-2"
        >
          <Eraser className="h-4 w-4" /> Clear
        </button>
        <button
          type="button"
          onClick={saveToGallery}
          className="flex min-h-11 items-center gap-2 rounded-xl bg-accent px-4 text-sm font-semibold text-accent-text transition hover:bg-accent-strong"
        >
          <ImagePlus className="h-4 w-4" /> Save to gallery
        </button>
      </div>

      <div>
        <h4 className="text-sm font-semibold uppercase tracking-wide text-ink-faint">Gallery</h4>
        {gallery.length === 0 ? (
          <p className="mt-2 rounded-xl bg-surface-2 px-4 py-6 text-center text-sm text-ink-faint">
            Your gallery is empty. Doodle something and save it above.
          </p>
        ) : (
          <ul className="mt-2 grid grid-cols-2 gap-3 sm:grid-cols-3">
            {gallery.map((doodle) => (
              <li key={doodle.id} className="relative overflow-hidden rounded-xl border border-line bg-surface">
                <img src={doodle.dataUrl} alt="Saved doodle" className="aspect-square w-full object-contain" />
                <button
                  type="button"
                  onClick={() => setGallery((prev) => prev.filter((d) => d.id !== doodle.id))}
                  aria-label="Delete doodle"
                  className="absolute right-2 top-2 flex h-9 w-9 items-center justify-center rounded-xl bg-surface/90 text-ink-faint shadow transition hover:bg-rose-500/10 hover:text-rose-500"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
