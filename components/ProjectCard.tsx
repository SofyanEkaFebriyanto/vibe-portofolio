import Link from 'next/link';
import type { Project } from '@/data/projects';
import { ArrowUpRightIcon } from './icons';

export const ProjectCard = ({ project }: { project: Project }) => {
  return (
    <article className="card flex h-full flex-col justify-between gap-8">
      <div className="space-y-5">
        <h3 className="font-heading text-2xl tracking-tight">{project.title}</h3>
        <p className="leading-relaxed text-muted">{project.summary}</p>
        <div className="flex flex-wrap items-center gap-2">
          {project.stack.map((item) => (
            <span key={item} className="tag">
              {item}
            </span>
          ))}
        </div>
        <dl className="space-y-4 border-t border-border pt-5 text-sm">
          <div>
            <dt className="font-semibold">Context</dt>
            <dd className="mt-1 leading-relaxed text-muted">{project.context}</dd>
          </div>
          <div>
            <dt className="font-semibold">Problem</dt>
            <dd className="mt-1 leading-relaxed text-muted">{project.problem}</dd>
          </div>
          <div>
            <dt className="font-semibold">Approach</dt>
            <dd className="mt-1 leading-relaxed text-muted">{project.approach}</dd>
          </div>
          <div>
            <dt className="font-semibold">Result</dt>
            <dd className="mt-1 leading-relaxed text-muted">{project.result}</dd>
          </div>
          <div>
            <dt className="font-semibold">Lessons learned</dt>
            <dd className="mt-1 leading-relaxed text-muted">{project.lessons}</dd>
          </div>
        </dl>
      </div>
      <div className="flex flex-wrap gap-x-6 gap-y-1">
        {project.links.map((link, index) =>
          link.href ? (
            <Link
              key={`${link.label}-${index}`}
              href={link.href}
              className="link-arrow"
              style={{ color: 'hsl(var(--info))' }}
            >
              {link.label}
              <ArrowUpRightIcon className="h-4 w-4" />
            </Link>
          ) : (
            <span
              key={`${link.label}-${index}`}
              className="inline-flex min-h-11 items-center text-sm text-muted"
            >
              {link.label}
            </span>
          )
        )}
      </div>
    </article>
  );
};
