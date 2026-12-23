'use client';

import { useState } from 'react';
import Link from 'next/link';
import { certifications, certCategories, featuredCertSlugs } from '../lib/certifications';
import SectionHeading from './SectionHeading';
import BrandLogo from './ui/BrandLogo';

export default function Certifications({ showAll = false }: { showAll?: boolean }) {
  const [activeCategory, setActiveCategory] = useState<string>('All');

  const visible = showAll
    ? activeCategory === 'All'
      ? certifications
      : certifications.filter((c) => c.category === activeCategory)
    : featuredCertSlugs
        .map((slug) => certifications.find((c) => c.slug === slug)!)
        .filter(Boolean);

  return (
    <section id="certifications" className="bg-background px-6 py-8 sm:px-8 md:py-12">
      <div className="mx-auto max-w-2xl">
        <SectionHeading
          index="05"
          title="Certifications"
          tag="Credentials"
          description="Credentials that back the work."
        />

        {showAll && (
          <div className="mb-8 flex flex-wrap gap-2">
            {['All', ...certCategories].map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`inline-flex items-center rounded-lg border px-3 py-1.5 font-mono text-xs transition-colors duration-200 ${
                  activeCategory === category
                    ? 'border-accent text-accent'
                    : 'border-line bg-surface text-foreground hover:border-accent'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        )}

        <div className="divide-y divide-line border-y border-line">
          {visible.map((cert) => {
            const row = (
              <>
                <span className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-md dark:bg-white/90">
                  <BrandLogo issuer={cert.issuer} size="sm" />
                </span>
                <span className="min-w-0 flex-1">
                  <h3 className="text-base font-normal leading-snug text-foreground transition-colors duration-200 group-hover:text-accent">
                    {cert.name}
                  </h3>
                  <span className="mt-1 block font-mono text-[10px] uppercase tracking-[0.15em] text-muted-foreground">
                    {cert.issuer}
                  </span>
                </span>
                <span className="font-mono text-xs text-faint-foreground">{cert.year}</span>
              </>
            );
            const rowClass =
              'group flex items-center gap-4 py-5 transition-colors duration-200 hover:bg-surface';

            return showAll ? (
              <a key={cert.slug} href={cert.image} target="_blank" rel="noopener noreferrer" className={rowClass}>
                {row}
              </a>
            ) : (
              <Link key={cert.slug} href="/certifications" className={rowClass}>
                {row}
              </Link>
            );
          })}
        </div>

        {!showAll && (
          <Link
            href="/certifications"
            className="mt-8 inline-block font-mono text-xs text-muted-foreground transition-colors duration-200 hover:text-accent"
          >
            See more on page 2 →
          </Link>
        )}
      </div>
    </section>
  );
}
