'use client';

import { useState } from 'react';
import GameModal, { games } from './GameLauncher';
import SectionHeading from './SectionHeading';

export default function Puzzles() {
  const [active, setActive] = useState<string | null>(null);

  return (
    <section id="puzzles" className="bg-background px-6 py-8 sm:px-8 md:py-12">
      <div className="mx-auto max-w-2xl">
        <SectionHeading
          index="08"
          title="Puzzles"
          tag="Games"
          description="Every good paper has a back page."
        />

        <div className="grid grid-cols-2 border-t border-l border-line sm:grid-cols-4">
          {games.map((game) => (
            <button
              key={game.id}
              type="button"
              onClick={() => setActive(game.id)}
              className="group flex flex-col items-start border-r border-b border-line p-4 text-left transition-colors duration-200 hover:bg-surface"
            >
              <span className="block text-base text-foreground transition-colors duration-200 group-hover:text-accent">
                {game.title}
              </span>
              <span className="mt-1 block text-[11px] leading-relaxed text-muted-foreground">
                {game.description}
              </span>
            </button>
          ))}
        </div>
      </div>

      {active && <GameModal active={active} onSelect={setActive} />}
    </section>
  );
}
