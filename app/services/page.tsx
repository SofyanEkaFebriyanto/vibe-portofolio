import Link from 'next/link';

import { canonicalFor } from '@/lib/seo';
import { ArrowRightIcon, CheckIcon } from '@/components/icons';
export const metadata = {
  alternates: canonicalFor('/services'),
  title: 'Services',
  description: 'What I can build for you — backends, mobile apps, web apps, AI integration, and deployment.'
};

const services = [
  {
    title: 'Backend APIs',
    desc: 'REST APIs that are boringly correct. Laravel or Go, with auth, roles, and test coverage — not just happy paths.',
    tags: ['Laravel', 'Go', 'REST', 'MySQL', 'SQLite']
  },
  {
    title: 'Mobile Apps',
    desc: 'Cross-platform apps with Flutter. One codebase, Android and iOS, with clean state management.',
    tags: ['Flutter', 'Dart']
  },
  {
    title: 'Web Apps',
    desc: 'Full-stack web apps — from landing pages to dashboards. Fast, clean, and easy to maintain.',
    tags: ['Next.js', 'React', 'Tailwind CSS']
  },
  {
    title: 'AI Integration',
    desc: 'LLM-powered features: chatbots, voice interfaces, agents that use tools, and memory systems. I run my own AI assistant 24/7, so this is home turf.',
    tags: ['LLM APIs', 'Agents', 'Voice', 'RAG']
  },
  {
    title: 'Deploy & Self-hosting',
    desc: 'Your app, running somewhere real. VPS setup, Docker, tunnels, domains, SSL, monitoring — I host my own infrastructure, so I know this stack cold.',
    tags: ['Linux', 'Docker', 'Cloudflare', 'CI/CD']
  }
];

const reasons = [
  {
    title: 'I own it end-to-end',
    desc: 'I don\'t just write code and disappear. I deploy it, monitor it, and keep it running. My own projects have been live 24/7 for months.'
  },
  {
    title: 'Tested, not hoped',
    desc: 'I write test cases before I get comfortable. My last API shipped with 136 validated cases. You get software that behaves.'
  },
  {
    title: 'Clear communication',
    desc: 'Regular updates, working demos, honest timelines. If something will take longer, you\'ll hear it from me first — not after the deadline.'
  },
  {
    title: 'Production experience',
    desc: 'I maintain a live e-commerce store and a public AI assistant. I\'ve dealt with real users, real bugs, and real 2 AM incidents.'
  }
];

const steps = [
  { n: '01', title: 'Chat', desc: 'Tell me what you need. No commitment, no sales pitch — just a conversation about whether I\'m the right fit.' },
  { n: '02', title: 'Scope', desc: 'We agree on exactly what gets built, by when, and for how much. Written down, no surprises.' },
  { n: '03', title: 'Build', desc: 'I build in the open with regular updates and working demos you can click through.' },
  { n: '04', title: 'Launch', desc: 'Deployed, tested, documented. You get the code, the docs, and a walkthrough.' },
  { n: '05', title: 'Support', desc: 'I stick around after launch. Bugs get fixed, questions get answered.' }
];

export default function ServicesPage() {
  return (
    <div className="container-page space-y-24 py-16">
      <section className="max-w-3xl space-y-6">
        <h1 className="font-heading text-4xl leading-[1.05] tracking-tight md:text-6xl">
          I build software that ships and stays up.
        </h1>
        <p className="text-lg leading-relaxed text-muted">
          Currently available for select freelance projects. If you need something
          built, deployed, and maintained, not just coded, let&apos;s talk.
        </p>
        <Link href="/contact" className="btn-primary">
          Start a project
          <ArrowRightIcon className="h-4 w-4" />
        </Link>
      </section>

      <section className="space-y-8">
        <h2 className="font-heading text-2xl">What I do</h2>
        <div className="divide-y divide-border border-y border-border">
          {services.map((s) => (
            <div
              key={s.title}
              className="grid gap-3 py-7 transition-colors duration-base ease-expo hover:bg-card/60 md:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)_minmax(0,1fr)] md:gap-8 md:px-4"
            >
              <h3 className="font-heading text-xl tracking-tight">{s.title}</h3>
              <p className="max-w-[60ch] leading-relaxed text-muted">{s.desc}</p>
              <div className="flex flex-wrap content-start gap-2">
                {s.tags.map((t) => (
                  <span key={t} className="tag">{t}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="space-y-8">
        <h2 className="font-heading text-2xl">Why work with me</h2>
        <div className="grid gap-6 md:grid-cols-2">
          {reasons.map((r) => (
            <div key={r.title} className="flex gap-4">
              <span className="mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-accent/10 text-accent">
                <CheckIcon className="h-4 w-4" />
              </span>
              <div>
                <h3 className="font-heading text-lg">{r.title}</h3>
                <p className="mt-2 text-sm text-muted">{r.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="space-y-8">
        <h2 className="font-heading text-2xl">How it works</h2>
        <div className="space-y-0">
          {steps.map((s) => (
            <div key={s.n} className="flex gap-6 border-t border-border py-6 last:border-b">
              <span className="font-heading text-sm text-muted w-8 shrink-0 pt-1">{s.n}</span>
              <div>
                <h3 className="font-heading text-lg">{s.title}</h3>
                <p className="mt-1 text-sm text-muted">{s.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="panel-inverted space-y-5">
        <h2 className="font-heading text-3xl tracking-tight">Have something in mind?</h2>
        <p className="max-w-xl leading-relaxed text-bg/80">
          The first chat is free and there&apos;s no pressure. Worst case, you get honest advice.
        </p>
        <div>
          <Link href="/contact" className="btn-primary">
            Start a project
            <ArrowRightIcon className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
