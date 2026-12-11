import { canonicalFor } from '@/lib/seo';
import { nowContent } from '@/content/now';
import { formatDate } from '@/lib/format';
import { Reveal } from '@/components/Reveal';

export const metadata = {
  alternates: canonicalFor('/now'),
  title: 'Now',
  description: 'A short, current view of what Sofyan is focused on.'
};

const sections = [
  { heading: 'Focused on', items: nowContent.focusedOn },
  { heading: 'Learning', items: nowContent.learning },
  { heading: 'Building', items: nowContent.building }
];

export default function NowPage() {
  return (
    <div className="container-page max-w-4xl space-y-16 py-16">
      <section className="space-y-4">
        <h1 className="font-heading text-4xl tracking-tight md:text-5xl">Now</h1>
        <p className="font-mono text-xs text-muted">
          Updated <time dateTime={nowContent.lastUpdated}>{formatDate(nowContent.lastUpdated)}</time>
        </p>
      </section>

      {sections.map((section) => (
        <Reveal key={section.heading}>
          <section className="space-y-5">
            <h2 className="font-heading text-2xl tracking-tight">{section.heading}</h2>
            <ul className="divide-y divide-border border-y border-border">
              {section.items.map((item) => (
                <li key={item} className="flex gap-4 py-5 md:px-4">
                  <span
                    aria-hidden="true"
                    className="mt-2.5 h-2.5 w-2.5 shrink-0 rotate-45 bg-accent"
                  />
                  <p className="max-w-[65ch] leading-relaxed text-muted">{item}</p>
                </li>
              ))}
            </ul>
          </section>
        </Reveal>
      ))}

      <Reveal>
        <div className="card space-y-3 p-8">
          <h2 className="font-heading text-2xl tracking-tight">Avoiding</h2>
          <p className="max-w-[65ch] leading-relaxed text-muted">{nowContent.avoiding}</p>
        </div>
      </Reveal>
    </div>
  );
}
