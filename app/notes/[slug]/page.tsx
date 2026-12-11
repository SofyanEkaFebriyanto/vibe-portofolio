import Link from 'next/link';
import { notFound } from 'next/navigation';
import { MDXRemote } from 'next-mdx-remote/rsc';
import remarkGfm from 'remark-gfm';
import { formatDate } from '@/lib/format';
import { canonicalFor } from '@/lib/seo';
import { getNoteBySlug, getNoteSlugs } from '@/lib/notes';
import { ArrowLeftIcon } from '@/components/icons';

export async function generateStaticParams() {
  const slugs = await getNoteSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: { slug: string } }) {
  const note = await getNoteBySlug(params.slug);
  if (!note) {
    return {};
  }

  return {
    title: note.title,
    description: note.excerpt,
    alternates: canonicalFor(`/notes/${params.slug}`),
    openGraph: {
      title: note.title,
      description: note.excerpt,
      type: 'article',
      publishedTime: note.date
    }
  };
}

export default async function NoteDetailPage({ params }: { params: { slug: string } }) {
  const note = await getNoteBySlug(params.slug);

  if (!note) {
    notFound();
  }

  return (
    <div className="container-page space-y-10 py-16">
      <Link
        href="/notes"
        className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-muted transition duration-fast ease-expo hover:text-accent"
      >
        <ArrowLeftIcon className="h-4 w-4" />
        Back to notes
      </Link>
      <header className="max-w-3xl space-y-5">
        <h1 className="font-heading text-4xl tracking-tight md:text-5xl">{note.title}</h1>
        <p className="font-mono text-xs text-muted">
          <time dateTime={note.date}>{formatDate(note.date)}</time>
        </p>
        <p className="text-lg leading-relaxed text-muted">{note.excerpt}</p>
        <div className="flex flex-wrap gap-2">
          {note.tags.map((tag) => (
            <span key={tag} className="tag">
              {tag}
            </span>
          ))}
        </div>
      </header>
      <article className="prose">
        <MDXRemote source={note.content} options={{ mdxOptions: { remarkPlugins: [remarkGfm] } }} />
      </article>
    </div>
  );
}
