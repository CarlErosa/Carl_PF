import { getContributions, GITHUB_USER } from '../lib/github';
import SectionHeading from './SectionHeading';

const CELL = 12;
const RADIUS = [0.9, 2.6, 3.6, 4.6, 5.6];

export default async function GitHubActivity() {
  const contributions = await getContributions();
  if (!contributions) return null;

  const { total, levels } = contributions;
  const weeks = Math.ceil(levels.length / 7);

  return (
    <section id="github" className="bg-background px-6 py-8 sm:px-8 md:py-12">
      <div className="mx-auto max-w-2xl">
        <SectionHeading
          index="04"
          title="GitHub"
          tag="Circulation"
          description="A year of commits, one ink dot per day."
        />

        <svg
          viewBox={`0 0 ${weeks * CELL} ${7 * CELL}`}
          role="img"
          aria-label={`${total} GitHub contributions in the last year`}
          className="ink-dots w-full"
        >
          {levels.map((level, day) => (
            <circle
              key={day}
              cx={Math.floor(day / 7) * CELL + CELL / 2}
              cy={(day % 7) * CELL + CELL / 2}
              r={RADIUS[level]}
              className={level === 0 ? 'fill-faint-foreground/50' : level === 4 ? 'fill-accent' : 'fill-foreground'}
            />
          ))}
        </svg>

        <div className="mt-5 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-2 font-mono text-xs text-muted-foreground">
          <span>{total} contributions in the last year</span>
          <a
            href={`https://github.com/${GITHUB_USER}`}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors duration-200 hover:text-accent"
          >
            @{GITHUB_USER} →
          </a>
        </div>
      </div>
    </section>
  );
}
