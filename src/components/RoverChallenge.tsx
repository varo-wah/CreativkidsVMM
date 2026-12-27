"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUp, Bot, Flag, Gamepad2, Play, RotateCcw, Undo2, X } from "lucide-react";

const moves = {
  left: { x: -1, y: 0, icon: ArrowLeft },
  up: { x: 0, y: -1, icon: ArrowUp },
  down: { x: 0, y: 1, icon: ArrowDown },
  right: { x: 1, y: 0, icon: ArrowRight }
};
type Direction = keyof typeof moves;
const directions = Object.keys(moves) as Direction[];
const walls = [2, 6, 8, 13];
const start = 15;
const goal = 4;
const limit = 10;

export function RoverChallenge() {
  const modal = useRef<HTMLDialogElement>(null);
  const [queue, setQueue] = useState<Direction[]>([]);
  const [position, setPosition] = useState(start);
  const [step, setStep] = useState<number | null>(null);
  const [feedback, setFeedback] = useState("");
  const running = step !== null;

  function edit(next: Direction[]) {
    setStep(null);
    setPosition(start);
    setFeedback("");
    setQueue(next);
  }

  useEffect(() => {
    if (step === null) return;
    const timer = setTimeout(() => {
      const move = moves[queue[step]];
      const column = position % 5 + move.x;
      const next = position + move.x + 5 * move.y;
      if (column < 0 || column >= 5 || next < 0 || next >= 20 || walls.includes(next)) {
        setFeedback(`Move ${step + 1} is blocked. Edit your route and try again.`);
      } else {
        setPosition(next);
        if (next === goal) {
          setFeedback(`You reached the flag in ${step + 1} moves!`);
        } else if (step + 1 < queue.length) {
          setStep(step + 1);
          return;
        } else {
          setFeedback("Almost there! Change your route or add another move.");
        }
      }
      setStep(null);
    }, 340);
    return () => clearTimeout(timer);
  }, [position, queue, step]);

  return (
    <>
      <button type="button" className="action action-outline" onClick={() => modal.current?.showModal()} aria-haspopup="dialog">
        <Gamepad2 size={21} strokeWidth={2.1} aria-hidden="true" /> Try a challenge
      </button>
      <dialog ref={modal} aria-labelledby="rover-title" onClose={() => edit([])}
        className="m-auto w-[92%] max-w-md rounded-3xl bg-white p-5 text-left text-slate-950 backdrop:bg-black/50 sm:p-7">
        <div className="flex items-center justify-between">
          <h2 id="rover-title" className="text-2xl font-bold">Program the rover</h2>
          <button type="button" className="p-2" aria-label="Close challenge" onClick={() => modal.current?.close()}><X /></button>
        </div>
        <p className="mt-1 text-sm text-slate-600">Queue up to {limit} moves to reach the flag without hitting a dark block. Press Run to test your route.</p>
        <div className="mx-auto my-4 grid max-w-[min(310px,44vh)] grid-cols-5 gap-1" role="img"
          aria-label={`Four rows of five squares. Rover at row ${Math.floor(position / 5) + 1}, column ${position % 5 + 1}. Flag at top right. Blocked squares are row 1 column 3, row 2 columns 2 and 4, row 3 column 4.`}>
          {Array.from({ length: 20 }, (_, i) => (
            <div key={i} className={`grid aspect-square place-items-center rounded-lg ${walls.includes(i) ? "bg-slate-800" : i === goal ? "bg-green-200" : "bg-amber-50"}`}>
              {position === i ? <Bot className="text-electric-600" /> : i === goal && <Flag className="text-green-800" />}
            </div>
          ))}
        </div>
        <div className="flex justify-center gap-2">
          {directions.map((direction) => {
            const Arrow = moves[direction].icon;
            return (
              <button type="button" key={direction} aria-label={`Add ${direction}`} disabled={running || queue.length >= limit}
                className="rounded-xl bg-sunshine-400 p-2.5 hover:bg-sunshine-500 disabled:opacity-50"
                onClick={() => edit([...queue, direction])}><Arrow /></button>
            );
          })}
          <button type="button" disabled={running || !queue.length} onClick={() => edit(queue.slice(0, -1))}
            className="rounded-xl bg-slate-100 p-2.5 disabled:opacity-50" aria-label="Undo last move"><Undo2 /></button>
        </div>
        <ol className="my-2 flex min-h-8 items-center justify-center" aria-label="Moves">
          {queue.map((direction, i) => {
            const Arrow = moves[direction].icon;
            return <li key={i} className={step === i ? "text-electric-500" : ""}><Arrow size={21} aria-hidden="true" /><span className="sr-only">{direction}</span></li>;
          })}
        </ol>
        <p role="status" className="mb-3 min-h-10 text-center text-sm font-semibold">
          {feedback || (running ? `Running move ${step + 1}` : `${queue.length} of ${limit} moves`)}
        </p>
        <div className="flex justify-center gap-2">
          <button type="button" className="action action-outline" onClick={() => edit([])}><RotateCcw size={16} />Reset</button>
          <button type="button" className="action action-red disabled:opacity-50" disabled={running || !queue.length}
            onClick={() => { setFeedback(""); setPosition(start); setStep(0); }}><Play size={16} />Run</button>
        </div>
      </dialog>
    </>
  );
}
