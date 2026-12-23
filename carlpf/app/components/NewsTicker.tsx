'use client';

import { Pause, Play } from 'lucide-react';
import { useState } from 'react';
import { certifications } from '../lib/certifications';
import { experiences } from '../lib/experience';
import { hackathons } from '../lib/hackathons';
import { projects } from '../lib/projects';

const headlines = [
  `${experiences[0].title}, ${experiences[0].org}`,
  `Certified: ${certifications[0].name}`,
  `${hackathons[0].result} at ${hackathons[0].name}`,
  `${projects.length} projects on file`,
];

function Headlines({ hidden = false }: { hidden?: boolean }) {
  return (
    <ul aria-hidden={hidden || undefined} className="flex shrink-0">
      {headlines.map((headline) => (
        <li key={headline} className="whitespace-nowrap pr-8">
          <span aria-hidden="true" className="mr-2 text-accent">■</span>
          {headline}
        </li>
      ))}
    </ul>
  );
}

export default function NewsTicker() {
  const [paused, setPaused] = useState(false);

  return (
    <div className="mt-8 flex items-center gap-3 border-y border-line py-2 font-mono text-[11px] text-muted-foreground">
      <span className="shrink-0 uppercase tracking-[0.2em] text-accent">Latest</span>
      <div className="ticker min-w-0 flex-1 overflow-hidden">
        <div className="ticker-track flex w-max" data-paused={paused || undefined}>
          <Headlines />
          <Headlines hidden />
        </div>
      </div>
      <button
        type="button"
        onClick={() => setPaused(!paused)}
        aria-label={paused ? 'Play headlines' : 'Pause headlines'}
        className="ticker-toggle shrink-0 p-1.5 transition-colors duration-200 hover:text-accent"
      >
        {paused ? <Play size={12} aria-hidden="true" /> : <Pause size={12} aria-hidden="true" />}
      </button>
    </div>
  );
}
