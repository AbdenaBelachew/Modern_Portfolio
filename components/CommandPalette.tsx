'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { AnimatePresence, motion } from 'framer-motion';
import { CornerDownLeft, FileText, Folder, Hash, Mail, Moon, Search } from 'lucide-react';
import { nav, site } from '@/data/site';
import { email } from '@/data/social';
import { projects } from '@/data/projects';
import { copyText, haptic } from '@/lib/feedback';

type Command = { id: string; group: string; label: string; hint?: string; icon: typeof Hash; run: () => void };

// Opens from anywhere with Ctrl/⌘ + K, or from any element dispatching "open-palette".
export default function CommandPalette() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [index, setIndex] = useState(0);
  const input = useRef<HTMLInputElement>(null);
  const list = useRef<HTMLUListElement>(null);

  const close = useCallback(() => {
    setOpen(false);
    setQuery('');
    setIndex(0);
  }, []);

  const commands = useMemo<Command[]>(() => {
    const goSection = (id: string) => () => {
      if (window.location.pathname === '/') {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
        history.replaceState(null, '', `#${id}`);
      } else {
        router.push(`/#${id}`);
      }
    };
    return [
      ...nav.map((n) => ({ id: `s-${n.id}`, group: 'Go to', label: n.label, icon: Hash, run: goSection(n.id) })),
      ...projects.map((p) => ({
        id: `p-${p.slug}`,
        group: 'Projects',
        label: p.name,
        hint: p.category,
        icon: Folder,
        run: () => router.push(`/work/${p.slug}`),
      })),
      {
        id: 'a-theme',
        group: 'Actions',
        label: 'Toggle dark mode',
        icon: Moon,
        run: () => document.querySelector<HTMLButtonElement>('button[aria-label="Toggle dark mode"]')?.click(),
      },
      { id: 'a-copy', group: 'Actions', label: 'Copy email address', hint: email, icon: Mail, run: () => void copyText(email, 'Email copied') },
      { id: 'a-cv', group: 'Actions', label: 'Open résumé', hint: 'PDF', icon: FileText, run: () => window.open(site.resume, '_blank', 'noopener') },
    ];
  }, [router]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return q ? commands.filter((c) => `${c.label} ${c.hint ?? ''} ${c.group}`.toLowerCase().includes(q)) : commands;
  }, [commands, query]);

  // Global shortcut + custom open event.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setOpen((o) => !o);
      }
    };
    const onOpen = () => setOpen(true);
    window.addEventListener('keydown', onKey);
    window.addEventListener('open-palette', onOpen);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('open-palette', onOpen);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    input.current?.focus();
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  useEffect(() => {
    list.current?.querySelector('[aria-selected="true"]')?.scrollIntoView({ block: 'nearest' });
  }, [index, results]);

  const run = (c: Command | undefined) => {
    if (!c) return;
    haptic();
    close();
    // Let the dialog unmount (and release the scroll lock) before navigating.
    setTimeout(c.run, 60);
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') close();
    else if (e.key === 'ArrowDown') {
      e.preventDefault();
      setIndex((i) => (results.length ? (i + 1) % results.length : 0));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setIndex((i) => (results.length ? (i - 1 + results.length) % results.length : 0));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      run(results[index]);
    }
  };

  let lastGroup = '';

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.15 }}
          className="fixed inset-0 z-[100] flex items-start justify-center bg-ink/40 px-4 pt-[14vh] backdrop-blur-sm"
          onMouseDown={(e) => e.target === e.currentTarget && close()}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Command palette"
            initial={{ opacity: 0, y: -12, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            onKeyDown={onKeyDown}
            className="w-full max-w-xl overflow-hidden rounded-lg border border-line-strong bg-surface shadow-lift"
          >
            <div className="flex items-center gap-3 border-b border-line px-4">
              <Search size={16} aria-hidden className="text-muted" />
              <input
                ref={input}
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setIndex(0);
                }}
                placeholder="Jump to a section, project or action…"
                aria-label="Search commands"
                role="combobox"
                aria-expanded="true"
                aria-controls="palette-list"
                aria-activedescendant={results[index] ? `cmd-${results[index].id}` : undefined}
                className="h-14 flex-1 bg-transparent text-[15px] text-ink outline-none placeholder:text-muted"
              />
              <kbd className="rounded border border-line px-1.5 py-0.5 font-mono text-[10px] text-muted">ESC</kbd>
            </div>

            <ul id="palette-list" ref={list} role="listbox" className="max-h-[50vh] overflow-y-auto p-2">
              {results.length === 0 && <li className="px-3 py-8 text-center text-sm text-muted">No matches for “{query}”.</li>}
              {results.map((c, i) => {
                const header = c.group !== lastGroup ? c.group : null;
                lastGroup = c.group;
                const Icon = c.icon;
                return (
                  <li key={c.id} role="presentation">
                    {header && (
                      <p className="px-3 pt-3 pb-1.5 font-mono text-[10.5px] tracking-[0.16em] text-muted uppercase">{header}</p>
                    )}
                    <div
                      id={`cmd-${c.id}`}
                      role="option"
                      aria-selected={i === index}
                      onMouseMove={() => setIndex(i)}
                      onClick={() => run(c)}
                      className={`flex cursor-pointer items-center gap-3 rounded-md px-3 py-2.5 text-sm transition-colors ${
                        i === index ? 'bg-accent-soft text-ink' : 'text-ink/80'
                      }`}
                    >
                      <Icon size={15} aria-hidden className={i === index ? 'text-accent' : 'text-muted'} />
                      <span className="flex-1 truncate">{c.label}</span>
                      {c.hint && <span className="hidden max-w-[40%] truncate text-xs text-muted sm:block">{c.hint}</span>}
                      {i === index && <CornerDownLeft size={13} aria-hidden className="text-accent" />}
                    </div>
                  </li>
                );
              })}
            </ul>

            <div className="flex items-center gap-4 border-t border-line px-4 py-2.5 font-mono text-[10.5px] text-muted">
              <span>↑↓ navigate</span>
              <span>↵ select</span>
              <span className="ml-auto">Ctrl K</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
