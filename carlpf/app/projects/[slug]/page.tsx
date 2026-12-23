import type { Metadata } from 'next';
import { ArrowLeft, ExternalLink, Github } from 'lucide-react';
import NextImage from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import Footer from '../../components/Footer';
import Header from '../../components/Header';
import Sidebar from '../../components/Sidebar';
import { projectStacks, projects } from '../../lib/projects';

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  return project ? { title: project.title, description: project.description } : {};
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) notFound();

  return (
    <>
      <Sidebar />
      <Header />
      <main>
        <div className="reading-progress" aria-hidden="true" />
        <article className="border-t border-line bg-background px-6 pt-24 pb-16 sm:px-8 md:py-24">
          <div className="mx-auto max-w-2xl">
            <Link
              href="/projects"
              className="group inline-flex items-center gap-1.5 font-mono text-xs text-muted-foreground transition-colors hover:text-accent"
            >
              <ArrowLeft
                size={12}
                className="transition-transform duration-200 group-hover:-translate-x-0.5"
              />
              back to projects
            </Link>

            <span className="mt-10 block font-mono text-xs text-accent">Features · 01</span>
            <h1 className="mt-2 text-2xl font-light tracking-tight text-foreground sm:text-3xl">
              {project.title}
            </h1>
            <p className="mt-3 font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
              By Carl Erosa · {project.role}
            </p>

            {project.image && (
              <figure className="mt-8">
                <div className="relative aspect-[16/10] border border-line">
                  <NextImage
                    src={project.image}
                    alt={`${project.title} live site`}
                    fill
                    priority
                    className="object-cover object-top"
                    sizes="(max-width: 768px) 100vw, 42rem"
                  />
                </div>
                <figcaption className="mt-2 font-mono text-[11px] text-faint-foreground">
                  {project.title}, as captured from the live site.
                </figcaption>
              </figure>
            )}

            {project.result && (
              <p className="mt-10 text-2xl leading-snug text-foreground [font-family:var(--font-playfair)]">
                <mark className="highlighter">{project.result}</mark>
              </p>
            )}

            <div className="mt-8 h-px w-8 bg-accent" />

            <p className="drop-cap mt-8 max-w-prose text-sm leading-relaxed text-muted-foreground">
              {project.description}
            </p>

            <div className="mt-8 flex flex-wrap gap-1.5">
              {(projectStacks[project.key] || []).map((tech) => (
                <span
                  key={tech}
                  className="rounded-md border border-line bg-surface px-2 py-0.5 font-mono text-[11px] text-muted-foreground"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="mt-10 flex items-center gap-6 border-t border-line pt-6">
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-normal text-foreground transition-colors hover:text-accent"
              >
                <ExternalLink size={14} aria-hidden="true" />
                View live
              </a>
              {project.githubUrl !== '#' && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-normal text-muted-foreground transition-colors hover:text-foreground"
                >
                  <Github size={14} aria-hidden="true" />
                  GitHub
                </a>
              )}
            </div>
          </div>
        </article>
      </main>
      <Footer />
    </>
  );
}
