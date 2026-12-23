'use client';

import { motion } from 'motion/react';
import Link from 'next/link';
import { projects, projectStacks } from '../lib/projects';
import SectionHeading from './SectionHeading';

interface SkillItem {
  name: string;
  proficiency: 'Proficient' | 'Comfortable';
  /** Names used in projectStacks, when they differ from `name`. */
  aliases?: string[];
}

interface SkillCategory {
  title: string;
  skills: SkillItem[];
}

export const skillCategories: SkillCategory[] = [
  {
    title: 'Cloud & DevOps',
    skills: [
      { name: 'AWS', proficiency: 'Proficient' },
      { name: 'Docker', proficiency: 'Proficient' },
      { name: 'GitHub Actions', proficiency: 'Proficient' },
      { name: 'CI/CD', proficiency: 'Proficient' },
      { name: 'Vercel', proficiency: 'Proficient' },
      { name: 'Linux', proficiency: 'Proficient' },
    ],
  },
  {
    title: 'Development',
    skills: [
      { name: 'Node.js', proficiency: 'Proficient' },
      { name: 'FastAPI', proficiency: 'Proficient' },
      { name: 'React & Next.js', proficiency: 'Proficient', aliases: ['React', 'Next.js'] },
      { name: 'TypeScript', proficiency: 'Proficient' },
      { name: 'PostgreSQL', proficiency: 'Proficient' },
      { name: 'Supabase', proficiency: 'Proficient' },
    ],
  },
  {
    title: 'Tools & Networking',
    skills: [
      { name: 'Postman', proficiency: 'Comfortable' },
      { name: 'Cisco Packet Tracer', proficiency: 'Comfortable' },
      { name: 'Git/GitHub', proficiency: 'Comfortable' },
      { name: 'API Integration', proficiency: 'Comfortable' },
    ],
  },
];

const MAX_PROJECTS = 3;

const projectsUsing = ({ name, aliases = [name] }: SkillItem) =>
  projects.filter((project) => projectStacks[project.key]?.some((tech) => aliases.includes(tech)));

export default function Skills() {
  return (
    <section id="stack" className="bg-background px-6 py-8 sm:px-8 md:py-12">
      <div className="mx-auto max-w-2xl">
        <SectionHeading
          index="07"
          title="Stack"
          tag="Tech"
          description="An index of the tools I work with, and the projects where you can see them."
        />

        <div className="space-y-10">
          {skillCategories.map((category) => (
            <div key={category.title}>
              <h3 className="mb-3 font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
                {category.title}
              </h3>
              <ul className="border-t border-line">
                {category.skills.map((skill, index) => {
                  const used = projectsUsing(skill);
                  return (
                    <li key={skill.name} className="flex items-baseline gap-3 py-2">
                      <span className="shrink-0 text-sm text-foreground">{skill.name}</span>
                      <motion.span
                        aria-hidden="true"
                        initial={{ scaleX: 0 }}
                        whileInView={{ scaleX: 1 }}
                        transition={{ duration: 0.6, delay: index * 0.05, ease: 'easeOut' }}
                        viewport={{ once: true }}
                        className="min-w-4 flex-1 origin-left border-b border-dotted border-faint-foreground/60"
                      />
                      {used.length > 0 ? (
                        <span className="flex flex-wrap justify-end gap-x-3 font-mono text-xs">
                          {used.slice(0, MAX_PROJECTS).map((project) => (
                            <Link
                              key={project.slug}
                              href={`/projects/${project.slug}`}
                              className="py-1 text-accent underline-offset-4 hover:underline"
                            >
                              {project.key}
                            </Link>
                          ))}
                          {used.length > MAX_PROJECTS && (
                            <Link
                              href="/projects"
                              aria-label={`${used.length - MAX_PROJECTS} more projects using ${skill.name}`}
                              className="py-1 text-muted-foreground underline-offset-4 hover:underline"
                            >
                              +{used.length - MAX_PROJECTS}
                            </Link>
                          )}
                        </span>
                      ) : (
                        <span className="py-1 font-mono text-xs text-faint-foreground">
                          {skill.proficiency}
                        </span>
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
