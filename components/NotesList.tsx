'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'motion/react';
import { formatDate } from '@/lib/format';
import { ArrowUpRightIcon } from './icons';

type NoteMeta = {
  slug: string;
  title: string;
  date: string;
  excerpt: string;
  tags: string[];
};

type NotesListProps = {
  notes: NoteMeta[];
};

export const NotesList = ({ notes }: NotesListProps) => {
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    if (!normalized) {
      return notes;
    }

    return notes.filter((note) => {
      const haystack = `${note.title} ${note.excerpt} ${note.tags.join(' ')}`.toLowerCase();
      return haystack.includes(normalized);
    });
  }, [notes, query]);

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <label htmlFor="notes-search" className="text-sm font-semibold">
            Search notes
          </label>
          <input
            id="notes-search"
            type="search"
            placeholder="Filter by topic, for example Docker"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            aria-describedby="notes-results-count"
            className="input mt-2 md:w-80"
          />
        </div>
        <p
          id="notes-results-count"
          aria-live="polite"
          className="font-mono text-xs tabular-nums text-muted"
        >
          {filtered.length} {filtered.length === 1 ? 'note' : 'notes'}
        </p>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-card border border-dashed border-borderStrong p-10 text-center">
          <h2 className="font-heading text-xl tracking-tight">
            No notes match &ldquo;{query.trim()}&rdquo;.
          </h2>
          <p className="mx-auto mt-2 max-w-[45ch] text-sm leading-relaxed text-muted">
            Try a different keyword, or clear the search to see every note again.
          </p>
          <button type="button" onClick={() => setQuery('')} className="btn-ghost mt-5">
            Clear search
          </button>
        </div>
      ) : (
        <motion.ul layout className="divide-y divide-border border-y border-border">
          <AnimatePresence initial={false}>
            {filtered.map((note) => (
              <motion.li
                key={note.slug}
                layout
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              >
                <article className="group grid items-start gap-4 py-7 transition-colors duration-base ease-expo hover:bg-card/60 md:grid-cols-[minmax(0,1fr)_auto] md:px-4">
                  <div className="space-y-3">
                    <h2 className="font-heading text-2xl tracking-tight">
                      <Link
                        href={`/notes/${note.slug}`}
                        className="transition-colors duration-fast ease-expo hover:text-accent"
                      >
                        {note.title}
                      </Link>
                    </h2>
                    <p className="font-mono text-xs text-muted">
                      <time dateTime={note.date}>{formatDate(note.date)}</time>
                      {note.tags.length > 0 ? ` · ${note.tags.join(' / ')}` : ''}
                    </p>
                    <p className="max-w-[65ch] leading-relaxed text-muted">{note.excerpt}</p>
                  </div>
                  <span
                    aria-hidden="true"
                    className="hidden h-11 w-11 items-center justify-center rounded-full border border-borderStrong transition duration-slow ease-expo group-hover:border-accent group-hover:bg-accent group-hover:text-accentText md:inline-flex"
                  >
                    <ArrowUpRightIcon className="h-4 w-4 transition-transform duration-slow ease-expo group-hover:translate-x-px group-hover:-translate-y-px" />
                  </span>
                </article>
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>
      )}
    </div>
  );
};
