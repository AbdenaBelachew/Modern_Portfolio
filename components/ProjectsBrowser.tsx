'use client';

import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { groupOf, projectGroups, projects, type ProjectGroup } from '@/data/projects';
import ProjectCard from './ProjectCard';
import ProjectTile from './ProjectTile';

type GroupFilter = 'All' | ProjectGroup;

// Technologies used by at least two projects become filter chips.
const techCounts = projects
  .flatMap((p) => p.tech)
  .reduce<Record<string, number>>((acc, t) => ({ ...acc, [t]: (acc[t] ?? 0) + 1 }), {});
const techOptions = Object.entries(techCounts)
  .filter(([, n]) => n >= 2)
  .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
  .map(([t]) => t);

// One swipeable row on phones; wraps from `sm` up.
const scrollRow =
  '-mx-5 flex snap-x items-center gap-2 overflow-x-auto px-5 pb-1 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 [&::-webkit-scrollbar]:hidden';

const chip = (on: boolean) =>
  `shrink-0 rounded-full border px-4 py-2.5 text-[13px] whitespace-nowrap transition-colors duration-200 sm:px-3.5 sm:py-1.5 ${
    on ? 'border-accent bg-accent-soft text-ink' : 'border-line text-muted hover:border-line-strong hover:text-ink'
  }`;

export default function ProjectsBrowser() {
  const [group, setGroup] = useState<GroupFilter>('All');
  const [tech, setTech] = useState<string | null>(null);

  const matches = useMemo(
    () => projects.filter((p) => (group === 'All' || groupOf(p) === group) && (!tech || p.tech.includes(tech))),
    [group, tech],
  );
  const filtering = group !== 'All' || tech !== null;
  const featured = matches.filter((p) => p.featured);
  const more = matches.filter((p) => !p.featured);

  return (
    <div>
      <div className="mb-14 space-y-4 border-b border-line pb-8 md:mb-20">
        <div role="group" aria-label="Filter by category" className={scrollRow}>
          <span className="mr-2 shrink-0 font-mono text-[11px] tracking-[0.16em] text-muted uppercase">Category</span>
          {(['All', ...projectGroups] as GroupFilter[]).map((g) => (
            <button key={g} type="button" aria-pressed={group === g} onClick={() => setGroup(g)} className={chip(group === g)}>
              {g}
            </button>
          ))}
        </div>
        <div role="group" aria-label="Filter by technology" className={scrollRow}>
          <span className="mr-2 shrink-0 font-mono text-[11px] tracking-[0.16em] text-muted uppercase">Tech</span>
          {techOptions.map((t) => (
            <button key={t} type="button" aria-pressed={tech === t} onClick={() => setTech(tech === t ? null : t)} className={chip(tech === t)}>
              {t}
            </button>
          ))}
        </div>
        <p aria-live="polite" className="font-mono text-xs text-muted">
          {matches.length} of {projects.length} projects
          {filtering && (
            <>
              {' · '}
              <button
                type="button"
                onClick={() => {
                  setGroup('All');
                  setTech(null);
                }}
                className="text-accent underline underline-offset-4"
              >
                Clear filters
              </button>
            </>
          )}
        </p>
      </div>

      {matches.length === 0 && <p className="py-16 text-center text-muted">No projects match this combination.</p>}

      <div className="space-y-24 md:space-y-32">
        <AnimatePresence mode="popLayout">
          {featured.map((project, i) => (
            <motion.div
              key={project.slug}
              layout
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
            >
              <ProjectCard project={project} index={i} flip={i % 2 === 1} />
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {more.length > 0 && (
        <div className={featured.length ? 'mt-28 md:mt-36' : ''}>
          <div className="mb-10 flex items-baseline justify-between gap-6 border-t border-line pt-6">
            <h3 className="text-2xl font-medium md:text-3xl">{featured.length ? 'More projects' : 'Projects'}</h3>
            <p className="font-mono text-xs text-muted">Platforms, SaaS &amp; websites · {String(more.length).padStart(2, '0')}</p>
          </div>
          <div className="grid gap-x-8 gap-y-16 sm:grid-cols-2 lg:grid-cols-3">
            {more.map((project) => (
              <ProjectTile key={project.slug} project={project} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
