import Link from 'next/link';
import { canonicalFor } from '@/lib/seo';
import { NotesList } from '@/components/NotesList';
import { formatDate } from '@/lib/format';
import { getAllNotes } from '@/lib/notes';

export const metadata = {
  alternates: canonicalFor('/notes'),
  title: 'Notes',
  description: 'Notes on systems, automation, and data-first decisions.'
};

export default async function NotesPage() {
  const notes = await getAllNotes();
  const pinnedSlug = 'building-with-code-thinking-with-data';
  const pinned = notes.find((note) => note.slug === pinnedSlug);
  const rest = notes.filter((note) => note.slug !== pinnedSlug);

  return (
    <div className="container-page space-y-10 py-16">
      <section className="max-w-2xl space-y-4">
        <h1 className="font-heading text-4xl tracking-tight md:text-5xl">Short notes on what I am learning.</h1>
        <p className="text-lg leading-relaxed text-muted">
          I document patterns, mistakes, and small decisions that make systems reliable.
        </p>
      </section>
      {pinned ? (
        <section className="rounded-panel border border-border bg-card p-6 md:p-8">
          <div className="space-y-3">
            <h2 className="font-heading text-2xl tracking-tight md:text-3xl">
              <Link href={`/notes/${pinned.slug}`} className="transition-colors duration-fast ease-expo hover:text-accent">
                Start here: {pinned.title}
              </Link>
            </h2>
            <p className="font-mono text-xs text-muted">
              <time dateTime={pinned.date}>{formatDate(pinned.date)}</time>
              {pinned.tags.length > 0 ? ` · ${pinned.tags.join(' / ')}` : ''}
            </p>
          </div>
          <p className="mt-4 max-w-[65ch] leading-relaxed text-muted">{pinned.excerpt}</p>
        </section>
      ) : null}
      <NotesList notes={rest} />
    </div>
  );
}
