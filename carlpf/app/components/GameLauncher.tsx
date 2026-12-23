'use client';

import { ArrowLeft, Gamepad2, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import Memory from './games/Memory';
import Pong from './games/Pong';
import Snake from './games/Snake';
import Tetris from './games/Tetris';

export const games = [
  {
    id: 'tetris',
    title: 'Tetris',
    description: 'Stack the blocks, clear the lines',
    controls: '← → move · ↑ rotate · space drop',
    accent: '#00d4ff',
    component: Tetris,
  },
  {
    id: 'snake',
    title: 'Snake',
    description: 'Eat the food, grow, survive',
    controls: 'arrow keys to steer',
    accent: '#22c55e',
    component: Snake,
  },
  {
    id: 'pong',
    title: 'Pong',
    description: 'First to 5 against the AI',
    controls: '↑ ↓ move paddle',
    accent: '#f59e0b',
    component: Pong,
  },
  {
    id: 'memory',
    title: 'Memory',
    description: 'Find all the matching pairs',
    controls: 'click to flip',
    accent: '#a855f7',
    component: Memory,
  },
];

interface GameModalProps {
  active: string;
  onSelect: (id: string | null) => void;
}

export default function GameModal({ active, onSelect }: GameModalProps) {
  const [showList, setShowList] = useState(false);
  const game = showList ? undefined : games.find((g) => g.id === active);
  const ActiveGame = game?.component ?? null;

  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => dialogRef.current?.focus(), []);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onSelect(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onSelect]);

  return (
    <div
      ref={dialogRef}
      tabIndex={-1}
      role="dialog"
      aria-modal="true"
      aria-label="Puzzles"
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 outline-none"
    >
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={() => onSelect(null)}
      />
      <div className="relative flex max-h-[90vh] w-full max-w-md flex-col overflow-hidden rounded-2xl border border-line bg-background shadow-2xl">
        <div className="flex items-center justify-between border-b border-line px-5 py-3">
          <span className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-faint-foreground">
            <Gamepad2 size={12} className="text-accent" />
            {game ? (
              <>
                puzzles
                <span className="text-line">/</span>
                <span style={{ color: game.accent }}>{game.title.toLowerCase()}</span>
              </>
            ) : (
              'puzzles'
            )}
          </span>
          <button
            onClick={() => onSelect(null)}
            aria-label="Close games"
            className="p-1 text-muted-foreground transition-colors hover:text-foreground"
          >
            <X size={16} />
          </button>
        </div>

        <div className="overflow-auto p-5">
          {ActiveGame ? (
            <>
              <button
                onClick={() => setShowList(true)}
                className="mb-4 inline-flex items-center gap-1 font-mono text-xs text-muted-foreground transition-colors hover:text-accent"
              >
                <ArrowLeft size={12} /> all games
              </button>
              <ActiveGame />
            </>
          ) : (
            <div className="flex flex-col gap-1.5">
              {games.map((g) => (
                <button
                  key={g.id}
                  onClick={() => {
                    onSelect(g.id);
                    setShowList(false);
                  }}
                  className="group flex items-center gap-3.5 rounded-xl px-3 py-3.5 text-left transition-colors duration-200 hover:bg-surface"
                >
                  <span className="min-w-0 flex-1">
                    <span className="block text-sm font-normal text-foreground">{g.title}</span>
                    <span className="mt-0.5 block truncate text-[11px] text-muted-foreground">
                      {g.description}
                    </span>
                  </span>
                  <span
                    className="shrink-0 font-mono text-[9px] uppercase tracking-wider text-faint-foreground"
                  >
                    {g.controls}
                  </span>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
