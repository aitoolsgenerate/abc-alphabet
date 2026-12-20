import React, { useCallback, useEffect, useRef, useState } from 'react';
import { CheckCircle2, ChevronLeft, ChevronRight, Eraser, Pencil, RotateCcw, Sparkles, Star, Trash2 } from 'lucide-react';
import { ALPHABET_DATA } from '../../data/alphabet';
import { audio } from '../../utils/audio';
import { AlphabetArt } from '../AlphabetArt';
import { ConfettiBurst, GameHeader, SpeakButton } from '../SharedUI';

interface TracingGameProps {
  tracedLetters: string[];
  onCompleteTrace: (letter: string, stars: number, coins: number) => void;
  onBack: () => void;
}

const PEN_COLORS = [
  { name: 'Blue', hex: '#2563EB' },
  { name: 'Pink', hex: '#EC4899' },
  { name: 'Green', hex: '#16A34A' },
  { name: 'Purple', hex: '#9333EA' },
  { name: 'Orange', hex: '#F97316' },
];

export const TracingGame: React.FC<TracingGameProps> = ({
  tracedLetters,
  onCompleteTrace,
  onBack,
}) => {
  const [letterIndex, setLetterIndex] = useState(0);
  const [caseMode, setCaseMode] = useState<'upper' | 'lower'>('upper');
  const [tool, setTool] = useState<'pencil' | 'eraser'>('pencil');
  const [penColor, setPenColor] = useState(PEN_COLORS[0].hex);
  const [feedback, setFeedback] = useState<{ message: string; pct: number; stars: number } | null>(null);
  const [confetti, setConfetti] = useState(false);
  const [hasInk, setHasInk] = useState(false);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const maskCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const drawingRef = useRef(false);
  const lastPointRef = useRef<{ x: number; y: number } | null>(null);

  const currentItem = ALPHABET_DATA[letterIndex];
  const displayChar = caseMode === 'upper' ? currentItem.letter : currentItem.lower;

  const CANVAS_SIZE = 380;

  const buildLetterMask = useCallback(() => {
    const mask = document.createElement('canvas');
    mask.width = CANVAS_SIZE;
    mask.height = CANVAS_SIZE;
    const mctx = mask.getContext('2d');
    if (!mctx) return;
    mctx.clearRect(0, 0, CANVAS_SIZE, CANVAS_SIZE);
    mctx.fillStyle = '#000000';
    mctx.textAlign = 'center';
    mctx.textBaseline = 'middle';
    mctx.font = `700 ${caseMode === 'upper' ? 275 : 265}px "Fredoka", ui-rounded, sans-serif`;
    mctx.fillText(displayChar, CANVAS_SIZE / 2, CANVAS_SIZE / 2 + 10);
    maskCanvasRef.current = mask;
  }, [displayChar, caseMode]);

  const clearCanvas = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.clearRect(0, 0, CANVAS_SIZE, CANVAS_SIZE);
    setHasInk(false);
    setFeedback(null);
  }, []);

  useEffect(() => {
    buildLetterMask();
    clearCanvas();
  }, [buildLetterMask, clearCanvas]);

  const getCoords = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return { x: 0, y: 0 };
    const rect = canvas.getBoundingClientRect();
    return {
      x: ((e.clientX - rect.left) / rect.width) * CANVAS_SIZE,
      y: ((e.clientY - rect.top) / rect.height) * CANVAS_SIZE,
    };
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    const pt = getCoords(e);
    drawingRef.current = true;
    lastPointRef.current = pt;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!ctx) return;
    ctx.save();
    ctx.globalCompositeOperation = tool === 'eraser' ? 'destination-out' : 'source-over';
    ctx.fillStyle = penColor;
    ctx.beginPath();
    ctx.arc(pt.x, pt.y, tool === 'eraser' ? 22 : 14, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
    if (tool === 'pencil') setHasInk(true);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!drawingRef.current || !lastPointRef.current) return;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!ctx) return;
    const pt = getCoords(e);
    ctx.save();
    ctx.globalCompositeOperation = tool === 'eraser' ? 'destination-out' : 'source-over';
    ctx.strokeStyle = penColor;
    ctx.lineWidth = tool === 'eraser' ? 44 : 28;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(lastPointRef.current.x, lastPointRef.current.y);
    ctx.lineTo(pt.x, pt.y);
    ctx.stroke();
    ctx.restore();
    lastPointRef.current = pt;
    if (tool === 'pencil') setHasInk(true);
  };

  const handlePointerUp = () => {
    drawingRef.current = false;
    lastPointRef.current = null;
  };

  const checkTracing = () => {
    const canvas = canvasRef.current;
    const mask = maskCanvasRef.current;
    if (!canvas || !mask) return;
    const ctx = canvas.getContext('2d');
    const mctx = mask.getContext('2d');
    if (!ctx || !mctx) return;

    const userData = ctx.getImageData(0, 0, CANVAS_SIZE, CANVAS_SIZE).data;
    const maskData = mctx.getImageData(0, 0, CANVAS_SIZE, CANVAS_SIZE).data;

    let maskPixels = 0;
    let hitPixels = 0;
    let outsidePixels = 0;

    // Sample every 2nd pixel for blazing speed
    for (let y = 0; y < CANVAS_SIZE; y += 2) {
      for (let x = 0; x < CANVAS_SIZE; x += 2) {
        const i = (y * CANVAS_SIZE + x) * 4 + 3;
        const onMask = maskData[i] > 120;
        const onUser = userData[i] > 80;
        if (onMask) {
          maskPixels++;
          if (onUser) hitPixels++;
        } else if (onUser) {
          outsidePixels++;
        }
      }
    }

    const coverage = maskPixels > 0 ? hitPixels / maskPixels : 0;
    const precisionPenalty = maskPixels > 0 ? Math.max(0, (outsidePixels - maskPixels * 0.45) / (maskPixels * 2.5)) : 0;
    const scorePct = Math.round(Math.max(0, Math.min(100, (coverage - precisionPenalty * 0.35) * 100)));

    if (scorePct >= 62) {
      const stars = scorePct >= 82 ? 3 : 2;
      const coins = stars === 3 ? 15 : 10;
      setFeedback({
        message: stars === 3 ? `Amazing job tracing ${displayChar}!` : `Great tracing of ${displayChar}!`,
        pct: scorePct,
        stars,
      });
      setConfetti(true);
      audio.playSfx('traceComplete');
      audio.speak(`Wonderful job! You traced the letter ${displayChar}!`);
      onCompleteTrace(currentItem.letter, stars, coins);
      window.setTimeout(() => setConfetti(false), 2300);
    } else if (scorePct >= 35) {
      setFeedback({
        message: `Nice start! Trace a little more of the dotted letter ${displayChar}.`,
        pct: scorePct,
        stars: 1,
      });
      audio.playSfx('click');
      audio.speak(`Nice try! Follow the dotted lines to finish the letter ${displayChar}.`);
    } else {
      setFeedback({
        message: `Follow the dotted lines for ${displayChar} with your finger or mouse!`,
        pct: scorePct,
        stars: 0,
      });
      audio.playSfx('wrong');
      audio.speak(`Try tracing right on top of the dotted letter ${displayChar}.`);
    }
  };

  const restartLetter = () => {
    audio.playSfx('click');
    clearCanvas();
    setTool('pencil');
    audio.speak(`Let's trace the letter ${displayChar}.`);
  };

  const selectLetter = (idx: number) => {
    audio.playSfx('click');
    setLetterIndex(idx);
    const next = ALPHABET_DATA[idx];
    audio.speak(`Trace the letter ${caseMode === 'upper' ? next.letter : next.lower}.`);
  };

  return (
    <div className="max-w-5xl mx-auto">
      <ConfettiBurst active={confetti} />
      <GameHeader
        title="Alphabet Tracing"
        subtitle={`${tracedLetters.length} letters traced`}
        accentColor="#EC4899"
        onBack={onBack}
        rightSlot={
          <div className="inline-flex items-center p-1 bg-white rounded-2xl border border-slate-200 shadow-sm">
            <button
              type="button"
              onClick={() => {
                audio.playSfx('click');
                setCaseMode('upper');
              }}
              className={`px-3.5 py-1.5 rounded-xl font-display font-bold text-sm cursor-pointer transition-colors ${
                caseMode === 'upper' ? 'bg-pink-500 text-white' : 'text-slate-600'
              }`}
            >
              ABC Capital
            </button>
            <button
              type="button"
              onClick={() => {
                audio.playSfx('click');
                setCaseMode('lower');
              }}
              className={`px-3.5 py-1.5 rounded-xl font-display font-bold text-sm cursor-pointer transition-colors ${
                caseMode === 'lower' ? 'bg-pink-500 text-white' : 'text-slate-600'
              }`}
            >
              abc Small
            </button>
          </div>
        }
      />

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_290px] gap-6 items-start">
        {/* Interactive Canvas Stage */}
        <div className="bg-white rounded-[2.25rem] p-4 sm:p-6 border-4 border-pink-200 toy-shadow">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <div className="flex items-center gap-3">
              <AlphabetArt letter={currentItem.letter} className="w-12 h-12" />
              <div>
                <div className="font-display font-bold text-lg text-slate-800">
                  Trace &ldquo;{displayChar}&rdquo;
                </div>
                <div className="text-xs font-bold text-slate-500">
                  {currentItem.letter} is for {currentItem.word}
                </div>
              </div>
            </div>
            <SpeakButton
              size="sm"
              label="Hear It"
              onClick={() => audio.speak(`Trace the letter ${displayChar}, for ${currentItem.word}.`)}
            />
          </div>

          {/* Drawing Box with Dotted Guide SVG underneath Canvas */}
          <div className="relative w-full max-w-[380px] aspect-square mx-auto rounded-[2rem] bg-sky-50/70 border-4 border-dashed border-sky-300 overflow-hidden select-none">
            {/* Writing Guide Lines */}
            <svg viewBox="0 0 380 380" className="absolute inset-0 w-full h-full pointer-events-none">
              <line x1="20" y1="88" x2="360" y2="88" stroke="#BAE6FD" strokeWidth="2" strokeDasharray="8 8" />
              <line x1="20" y1="192" x2="360" y2="192" stroke="#FDE68A" strokeWidth="2.5" strokeDasharray="10 8" />
              <line x1="20" y1="294" x2="360" y2="294" stroke="#BAE6FD" strokeWidth="2" />
              {/* Dotted Alphabet Template */}
              <text
                x="190"
                y="200"
                textAnchor="middle"
                dominantBaseline="central"
                fontFamily="Fredoka, ui-rounded, sans-serif"
                fontWeight="700"
                fontSize={caseMode === 'upper' ? '275' : '265'}
                fill="#FFFFFF"
                fillOpacity="0.65"
                stroke="#94A3B8"
                strokeWidth="4.5"
                strokeDasharray="10 9"
                strokeLinejoin="round"
              >
                {displayChar}
              </text>
            </svg>

            <canvas
              ref={canvasRef}
              width={CANVAS_SIZE}
              height={CANVAS_SIZE}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerUp}
              className="relative z-10 w-full h-full touch-none cursor-crosshair"
            />
          </div>

          {/* Feedback Banner */}
          {feedback && (
            <div
              className={`mt-4 rounded-2xl p-3.5 border-2 flex flex-wrap items-center justify-between gap-2 animate-pop-in ${
                feedback.stars >= 2
                  ? 'bg-emerald-50 border-emerald-300 text-emerald-800'
                  : 'bg-amber-50 border-amber-300 text-amber-800'
              }`}
            >
              <div className="flex items-center gap-2 font-display font-bold text-sm sm:text-base">
                {feedback.stars >= 2 ? (
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                ) : (
                  <Sparkles className="w-5 h-5 text-amber-500 shrink-0" />
                )}
                <span>{feedback.message}</span>
              </div>
              <div className="flex items-center gap-1">
                {[1, 2, 3].map((n) => (
                  <Star
                    key={n}
                    className={`w-5 h-5 ${
                      n <= feedback.stars
                        ? 'fill-amber-400 text-amber-500'
                        : 'fill-white text-slate-300'
                    }`}
                  />
                ))}
                <span className="ml-1 text-xs font-bold tabular-nums">{feedback.pct}%</span>
              </div>
            </div>
          )}

          {/* Previous / Check / Next */}
          <div className="flex flex-wrap items-center justify-center gap-3 mt-5">
            <button
              type="button"
              onClick={() => selectLetter((letterIndex - 1 + 26) % 26)}
              className="toy-btn inline-flex items-center gap-1 px-4 py-2.5 rounded-2xl bg-slate-100 text-slate-700 font-display font-bold cursor-pointer"
              style={{ boxShadow: '0 4px 0 #CBD5E1' }}
            >
              <ChevronLeft className="w-5 h-5" />
              <span>Prev</span>
            </button>

            <button
              type="button"
              onClick={checkTracing}
              disabled={!hasInk}
              className="toy-btn inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-emerald-500 text-white font-display font-bold text-base cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
              style={{ boxShadow: '0 5px 0 #047857' }}
            >
              <CheckCircle2 className="w-5 h-5" />
              <span>Check My Letter</span>
            </button>

            <button
              type="button"
              onClick={() => selectLetter((letterIndex + 1) % 26)}
              className="toy-btn inline-flex items-center gap-1 px-4 py-2.5 rounded-2xl bg-pink-500 text-white font-display font-bold cursor-pointer"
              style={{ boxShadow: '0 4px 0 #BE185D' }}
            >
              <span>Next</span>
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Tools & Controls Sidebar */}
        <div className="bg-white rounded-[2rem] p-5 border-2 border-slate-200 toy-shadow space-y-5">
          <div>
            <div className="text-sm font-display font-bold text-slate-700 mb-2">Drawing Tool</div>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => {
                  audio.playSfx('click');
                  setTool('pencil');
                }}
                className={`toy-btn flex items-center justify-center gap-2 py-2.5 rounded-2xl font-display font-bold text-sm cursor-pointer ${
                  tool === 'pencil'
                    ? 'bg-sky-500 text-white'
                    : 'bg-slate-100 text-slate-600'
                }`}
                style={tool === 'pencil' ? { boxShadow: '0 4px 0 #0284C7' } : undefined}
              >
                <Pencil className="w-4 h-4" />
                <span>Pencil</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  audio.playSfx('click');
                  setTool('eraser');
                }}
                className={`toy-btn flex items-center justify-center gap-2 py-2.5 rounded-2xl font-display font-bold text-sm cursor-pointer ${
                  tool === 'eraser'
                    ? 'bg-amber-500 text-white'
                    : 'bg-slate-100 text-slate-600'
                }`}
                style={tool === 'eraser' ? { boxShadow: '0 4px 0 #B45309' } : undefined}
              >
                <Eraser className="w-4 h-4" />
                <span>Eraser</span>
              </button>
            </div>
          </div>

          <div>
            <div className="text-sm font-display font-bold text-slate-700 mb-2">Crayon Color</div>
            <div className="flex items-center gap-2.5 flex-wrap">
              {PEN_COLORS.map((c) => (
                <button
                  key={c.hex}
                  type="button"
                  onClick={() => {
                    audio.playSfx('click');
                    setPenColor(c.hex);
                    setTool('pencil');
                  }}
                  aria-label={`${c.name} crayon`}
                  className={`w-10 h-10 rounded-full cursor-pointer transition-transform ${
                    penColor === c.hex && tool === 'pencil'
                      ? 'scale-115 ring-4 ring-slate-800/20 border-2 border-white'
                      : 'border-2 border-white hover:scale-105'
                  }`}
                  style={{ backgroundColor: c.hex, boxShadow: '0 3px 0 rgba(15,23,42,0.18)' }}
                />
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => {
                audio.playSfx('click');
                clearCanvas();
              }}
              className="toy-btn flex items-center justify-center gap-1.5 py-2.5 rounded-2xl bg-slate-100 text-slate-700 font-display font-bold text-sm cursor-pointer border border-slate-200"
            >
              <Trash2 className="w-4 h-4" />
              <span>Clear</span>
            </button>
            <button
              type="button"
              onClick={restartLetter}
              className="toy-btn flex items-center justify-center gap-1.5 py-2.5 rounded-2xl bg-violet-100 text-violet-700 font-display font-bold text-sm cursor-pointer border border-violet-200"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Restart</span>
            </button>
          </div>

          <div>
            <div className="text-sm font-display font-bold text-slate-700 mb-2">Pick a Letter</div>
            <div className="grid grid-cols-6 gap-1.5">
              {ALPHABET_DATA.map((item, idx) => {
                const done = tracedLetters.includes(item.letter);
                const active = idx === letterIndex;
                return (
                  <button
                    key={item.letter}
                    type="button"
                    onClick={() => selectLetter(idx)}
                    className={`h-9 rounded-lg font-display font-bold text-sm cursor-pointer transition-all ${
                      active
                        ? 'bg-pink-500 text-white shadow-sm scale-105'
                        : done
                        ? 'bg-emerald-100 text-emerald-700 border border-emerald-200'
                        : 'bg-slate-50 text-slate-600 border border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    {caseMode === 'upper' ? item.letter : item.lower}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
