'use client';

import { useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Blocks, CodeXml, Compass, Container, Database, Server } from 'lucide-react';
import { skillGroups, type SkillGroup } from '@/data/skills';
import { projects } from '@/data/projects';

const icons: Record<SkillGroup['icon'], typeof Server> = {
  code: CodeXml,
  server: Server,
  blocks: Blocks,
  container: Container,
  database: Database,
  compass: Compass,
};

// Loose match between a skill name and a project's tech list ("ASP.NET Core" ~ "ASP.NET", "LDAP" ~ "LDAP/AD").
const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9#.]+/g, '');
function projectsUsing(skill: string) {
  const k = norm(skill);
  if (k.length < 3 || k === 'cicd') return [];
  return projects.filter((p) => p.tech.some((t) => norm(t).includes(k) || (norm(t).length > 3 && k.includes(norm(t)))));
}

export default function StackExplorer() {
  const [gi, setGi] = useState(0);
  const [skill, setSkill] = useState<string | null>(null);
  const group = skillGroups[gi];
  const used = skill ? projectsUsing(skill) : [];

  return (
    <div className="grid gap-8 md:grid-cols-12 md:gap-12">
      <div role="tablist" aria-label="Skill categories" className="-mx-5 flex snap-x gap-2 overflow-x-auto px-5 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:col-span-4 md:mx-0 md:flex-col md:gap-0 md:overflow-visible md:px-0 md:pb-0">
        {skillGroups.map((g, i) => {
          const Icon = icons[g.icon];
          const on = i === gi;
          return (
            <button
              key={g.title}
              role="tab"
              type="button"
              id={`tab-${i}`}
              aria-selected={on}
              aria-controls="stack-panel"
              onClick={(e) => {
                e.currentTarget.scrollIntoView({ inline: 'center', block: 'nearest', behavior: 'smooth' });
                setGi(i);
                setSkill(null);
              }}
              className={`group relative flex shrink-0 snap-start items-center gap-3 rounded-md border px-4 py-3 text-left text-sm transition-colors md:rounded-none md:border-0 md:border-b md:border-line md:py-4 ${
                on ? 'border-accent text-ink' : 'border-line text-muted hover:text-ink'
              }`}
            >
              {on && (
                <motion.span
                  layoutId="stack-tab"
                  aria-hidden
                  className="absolute inset-y-0 left-0 hidden w-0.5 bg-accent md:block"
                />
              )}
              <Icon size={16} aria-hidden className={on ? 'text-accent' : ''} />
              <span className="font-mono text-xs tracking-[0.12em] uppercase">{g.title}</span>
              <span className="ml-auto hidden font-mono text-[11px] text-muted md:block">{String(g.items.length).padStart(2, '0')}</span>
            </button>
          );
        })}
      </div>

      <div id="stack-panel" role="tabpanel" aria-labelledby={`tab-${gi}`} className="md:col-span-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={group.title}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.25 }}
          >
            <p className="max-w-xl text-lg text-muted">{group.summary}</p>
            <ul className="mt-8 flex flex-wrap gap-2.5">
              {group.items.map((s, i) => (
                <motion.li key={s} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.04 }}>
                  <button
                    type="button"
                    aria-pressed={skill === s}
                    onClick={() => setSkill(skill === s ? null : s)}
                    className={`rounded-md border px-4 py-3 font-display text-base sm:py-2.5 transition-all duration-200 hover:-translate-y-0.5 ${
                      skill === s ? 'border-accent bg-accent-soft text-ink' : 'border-line bg-bg hover:border-accent/60'
                    }`}
                  >
                    {s}
                  </button>
                </motion.li>
              ))}
            </ul>

            <div aria-live="polite" className="mt-8 min-h-28 border-t border-dashed border-line pt-5">
              {!skill ? (
                <p className="font-mono text-xs text-muted">Select a technology ↑</p>
              ) : used.length > 0 ? (
                <>
                  <p className="font-mono text-[11px] tracking-[0.14em] text-muted uppercase">
                    {skill} · used in {used.length} project{used.length > 1 ? 's' : ''}
                  </p>
                  <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-2">
                    {used.map((p) => (
                      <li key={p.slug}>
                        <Link href={`/work/${p.slug}`} className="group inline-flex items-center gap-1 text-sm text-accent">
                          <span className="link-draw">{p.name}</span>
                          <ArrowUpRight size={13} aria-hidden className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </>
              ) : (
                <p className="text-sm text-muted">
                  <span className="text-ink">{skill}</span> is part of my professional toolkit; see the experience section for where it&apos;s applied.
                </p>
              )}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
