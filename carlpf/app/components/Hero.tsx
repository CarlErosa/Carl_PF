import { projects } from '../lib/projects';
import Dateline from './Dateline';
import NewsTicker from './NewsTicker';
import Portrait from './Portrait';
import VisitorCounter from './VisitorCounter';

const NAME = 'Carl Erosa';

const socialLinks = [
  { label: 'GitHub', href: 'https://github.com/CarlErosa' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/carl-melvin-erosa-4805b4304/' },
  { label: 'TikTok', href: 'https://www.tiktok.com/@devwcarl' },
  { label: 'Email', href: 'mailto:carlmelvinerosa3@gmail.com' },
];

export default function Hero() {
  return (
    <section
      id="home"
      className="masthead flex min-h-fit items-center bg-background px-6 pt-24 pb-10 sm:px-8 md:pt-10"
    >
      <div className="mx-auto w-full max-w-2xl text-left">
        <div className="press-rule h-[5px] border-y border-foreground" />
        <div className="flex flex-wrap justify-between gap-x-4 gap-y-1 border-b border-line py-2 font-mono text-[10px] uppercase tracking-[0.15em] text-muted-foreground">
          <span>Vol. 1 · No. {projects.length} · Manila</span>
          <Dateline />
        </div>

        <Portrait />

        <p className="press-type mt-8 w-fit font-mono text-[10px] uppercase tracking-[0.25em] text-accent">
          Systems Desk
        </p>

        <h1 className="mt-4 text-4xl font-light leading-[1.05] tracking-[-0.02em] text-foreground sm:text-5xl md:text-6xl">
          <span className="sr-only">{NAME}</span>
          <span aria-hidden="true">
            {[...NAME].map((letter, i) => (
              <span key={i} className="press-letter" style={{ animationDelay: `${200 + i * 45}ms` }}>
                {letter}
              </span>
            ))}
          </span>
        </h1>

        <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.2em] text-faint-foreground">
          By Himself
        </p>

        <p className="mt-5 max-w-md text-sm leading-relaxed text-muted-foreground md:text-base">
          I build systems that scale — cloud infrastructure, CI/CD pipelines,
          and full-stack apps that hold up under real{' '}
          <span className="whitespace-nowrap">
            load.
            <span className="caret blink" aria-hidden="true" />
          </span>
        </p>

        <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-xs">
          {socialLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target={link.href.startsWith('mailto') ? undefined : '_blank'}
              rel={link.href.startsWith('mailto') ? undefined : 'noopener noreferrer'}
              className="text-muted-foreground transition-colors duration-200 hover:text-accent"
            >
              {link.label.toLowerCase()}
            </a>
          ))}
        </div>

        <div className="clear-both">
          <NewsTicker />
        </div>

        <p className="mt-8 font-mono text-xs text-faint-foreground">
          4+ orgs led · {projects.length} projects shipped · 1st Runner Up, Uthak 2025
        </p>

        <div className="mt-6 flex font-mono text-xs text-faint-foreground">
          <VisitorCounter />
        </div>
      </div>
    </section>
  );
}
