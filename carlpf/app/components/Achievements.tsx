'use client';

import { motion } from 'motion/react';
import NextImage from 'next/image';
import Link from 'next/link';
import { hackathons } from '../lib/hackathons';
import SectionHeading from './SectionHeading';

export default function Achievements() {
  return (
    <section className="bg-background px-6 py-8 sm:px-8 md:py-12">
      <div className="mx-auto max-w-2xl">
        <SectionHeading
          index="03"
          title="Hackathons"
          tag="Events"
          description="Ships that made it to judging — built fast, built to work."
        />

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {hackathons.map((a) => (
            <Link
              key={a.slug}
              href={`/hackathons/${a.slug}`}
              className="group overflow-hidden rounded-xl border border-line bg-background transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_18px_36px_-20px_rgba(10,10,10,0.3)]"
            >
              <div className="halftone relative h-32 overflow-hidden border-b border-line">
                <NextImage
                  src={a.image}
                  alt={`${a.name} - ${a.result}, ${a.year}`}
                  fill
                  className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  sizes="(max-width: 640px) 100vw, 33vw"
                />
                <motion.span
                  initial={{ opacity: 0, scale: 1.8, rotate: -14 }}
                  whileInView={{ opacity: 1, scale: 1, rotate: -6 }}
                  transition={{ type: 'spring', stiffness: 500, damping: 22, delay: 0.25 }}
                  viewport={{ once: true, amount: 0.3 }}
                  className="absolute right-3 bottom-3 z-10 border-2 border-accent bg-background px-2 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-accent"
                >
                  {a.result}
                </motion.span>
              </div>
              <div className="p-4">
                <span className="mb-2 block font-mono text-[11px] text-faint-foreground">{a.year}</span>
                <h3 className="text-base font-normal text-foreground transition-colors duration-200 group-hover:text-accent">
                  {a.name}
                </h3>
                <p className="mt-0.5 text-xs text-muted-foreground">{a.role}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
