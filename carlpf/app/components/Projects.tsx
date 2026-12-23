'use client';

import { AnimatePresence, motion, useReducedMotion, useSpring } from 'motion/react';
import NextImage from 'next/image';
import Link from 'next/link';
import { useState, type PointerEvent } from 'react';
import { projects } from '../lib/projects';
import SectionHeading from './SectionHeading';

const featured = ['verde', 'adph-registration-platform', 'icpep-ncr-website'];

const PREVIEW_WIDTH = 256;
const spring = { stiffness: 300, damping: 30 };

export default function Projects({ showAll = false }: { showAll?: boolean }) {
  const visible = showAll ? projects : projects.filter((p) => featured.includes(p.slug));
  const lead = showAll ? undefined : visible[0];
  const rows = lead ? visible.slice(1) : visible;

  const reduceMotion = useReducedMotion();
  const [preview, setPreview] = useState<string | null>(null);
  const x = useSpring(0, spring);
  const y = useSpring(0, spring);

  const followCursor = (event: PointerEvent, image?: string) => {
    if (event.pointerType !== 'mouse' || reduceMotion || !image) return;
    const nextX = Math.min(event.clientX + 24, window.innerWidth - PREVIEW_WIDTH - 24);
    const nextY = event.clientY + 20;
    if (preview) {
      x.set(nextX);
      y.set(nextY);
    } else {
      x.jump(nextX);
      y.jump(nextY);
    }
    setPreview(image);
  };

  return (
    <section id="projects" className="bg-background px-6 py-8 sm:px-8 md:py-12">
      <div className="mx-auto max-w-2xl">
        <SectionHeading
          index="01"
          title="Projects"
          tag="Features"
          description="Systems and platforms I've designed and shipped — built to hold up under load."
        />

        {lead?.image && (
          <Link href={`/projects/${lead.slug}`} className="group mb-8 block">
            <div className="halftone relative aspect-[16/9] border border-line">
              <NextImage
                src={lead.image}
                alt={`${lead.title} homepage`}
                fill
                className="object-cover object-top"
                sizes="(max-width: 768px) 100vw, 42rem"
              />
            </div>
            <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.2em] text-accent">
              Lead story · {lead.role}
            </p>
            <h3 className="mt-2 text-3xl font-normal tracking-tight text-foreground transition-colors duration-200 group-hover:text-accent sm:text-4xl">
              {lead.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{lead.description}</p>
          </Link>
        )}

        <div className="divide-y divide-line border-y border-line">
          {rows.map((project, index) => (
            <Link
              key={project.slug}
              href={`/projects/${project.slug}`}
              onPointerMove={(event) => followCursor(event, project.image)}
              onPointerLeave={() => setPreview(null)}
              onClick={() => setPreview(null)}
              className="group grid grid-cols-1 gap-3 py-6 transition-colors duration-200 hover:bg-surface sm:grid-cols-12 sm:gap-8"
            >
              <span className="font-mono text-xs text-faint-foreground sm:col-span-1">
                {String(index + (lead ? 2 : 1)).padStart(2, '0')}
              </span>

              <div className="sm:col-span-11">
                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                  <h3 className="text-lg font-normal tracking-tight text-foreground transition-colors duration-200 group-hover:text-accent">
                    {project.title}
                  </h3>
                  <span className="font-mono text-[10px] uppercase tracking-wider text-faint-foreground">
                    {project.role}
                  </span>
                </div>
                <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-muted-foreground">
                  {project.description}
                </p>
              </div>
            </Link>
          ))}
        </div>

        {!showAll && (
          <Link
            href="/projects"
            className="mt-8 inline-block font-mono text-xs text-muted-foreground transition-colors duration-200 hover:text-accent"
          >
            See more on page 2 →
          </Link>
        )}
      </div>

      <AnimatePresence>
        {preview && (
          <motion.div
            aria-hidden="true"
            style={{ x, y, width: PREVIEW_WIDTH }}
            initial={{ opacity: 0, scale: 0.9, rotate: -8 }}
            animate={{ opacity: 1, scale: 1, rotate: -3 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="pointer-events-none fixed top-0 left-0 z-40 border border-line bg-background p-1.5 shadow-lg"
          >
            <div className="relative aspect-[16/10]">
              <NextImage src={preview} alt="" fill loading="eager" className="object-cover object-top" sizes="256px" />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
