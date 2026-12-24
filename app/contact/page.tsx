import Link from 'next/link';
import { canonicalFor } from '@/lib/seo';
import { CopyEmailButton } from '@/components/CopyEmailButton';
import { ArrowUpRightIcon } from '@/components/icons';

export const metadata = {
  alternates: canonicalFor('/contact'),
  title: 'Contact',
  description: 'Reach out to Sofyan for collaboration or thoughtful conversations.'
};

const email = 'sofyanekafebriyanto@gmail.com';

export default function ContactPage() {
  return (
    <div className="container-page space-y-16 py-16">
      <section className="max-w-2xl space-y-4">
        <h1 className="font-heading text-4xl tracking-tight md:text-5xl">If it&apos;s useful, I&apos;m in.</h1>
        <p className="text-lg leading-relaxed text-muted">
          If you want to collaborate or exchange ideas, reach out.
        </p>
      </section>

      <section className="grid gap-10 md:grid-cols-[1.2fr_0.8fr]">
        <form
          className="card space-y-6"
          action={`mailto:${email}`}
          method="post"
          encType="text/plain"
        >
          <div>
            <label htmlFor="name" className="text-sm font-semibold text-text">
              Name
            </label>
            <input
              id="name"
              name="name"
              type="text"
              autoComplete="name"
              required
              className="input mt-2"
            />
          </div>
          <div>
            <label htmlFor="email" className="text-sm font-semibold text-text">
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              inputMode="email"
              autoComplete="email"
              required
              className="input mt-2"
            />
          </div>
          <div>
            <label htmlFor="message" className="text-sm font-semibold text-text">
              Message
            </label>
            <textarea
              id="message"
              name="message"
              required
              rows={5}
              className="input mt-2"
            />
          </div>
          <button type="submit" className="btn-primary">
            Send message
          </button>
        </form>

        <aside className="space-y-6">
          <div className="card space-y-4">
            <p className="text-sm text-muted">Direct email</p>
            <p className="break-all text-lg font-semibold">{email}</p>
            <CopyEmailButton email={email} />
          </div>
          <div className="card space-y-4">
            <p className="text-sm text-muted">Social</p>
            <div className="flex flex-col text-sm">
              {[
                { label: 'GitHub', href: 'https://github.com/SofyanEkaFebriyanto' },
                { label: 'Instagram @fya.n9', href: 'https://www.instagram.com/fya.n9' },
                { label: 'LinkedIn', href: 'https://linkedin.com/in/sofyan-eka-febriyanto' },
                { label: 'X', href: 'https://x.com/SofyanEkaFebriyanto' },
                { label: 'Sofyan Eka Febriyanto di sofyan.bond', href: 'https://www.sofyan.bond/' }
              ].map((social) => (
                <Link
                  key={social.label}
                  href={social.href}
                  className="inline-flex min-h-11 items-center gap-1.5 font-semibold transition duration-fast ease-expo hover:text-accent"
                  style={{ color: 'hsl(var(--info))' }}
                >
                  {social.label}
                  <ArrowUpRightIcon className="h-4 w-4" />
                </Link>
              ))}
            </div>
          </div>
        </aside>
      </section>
    </div>
  );
}
