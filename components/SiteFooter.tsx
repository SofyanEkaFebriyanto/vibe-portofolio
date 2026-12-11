import Link from 'next/link';

const footerLinks = [
  { label: 'Notes', href: '/notes' },
  { label: 'Projects', href: '/projects' },
  { label: 'Now', href: '/now' },
  { label: 'Contact', href: '/contact' }
];

export const SiteFooter = () => {
  return (
    <footer className="border-t border-border">
      <div className="container-page space-y-8 py-12">
        <p className="font-heading text-3xl tracking-tight md:text-5xl">
          Sofyan Eka Febriyanto
        </p>
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <p className="max-w-xl text-sm leading-relaxed text-muted">
            Vocational student focused on software, data, and decision-making systems.
            I build things that actually work, not just ideas.
          </p>
          <nav aria-label="Footer" className="flex flex-wrap items-center gap-1">
            {footerLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="inline-flex min-h-11 items-center rounded-control px-3 text-sm text-muted transition duration-fast ease-expo hover:text-accent"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
        <p className="border-t border-border pt-6 font-mono text-xs text-muted">
          © 2026 Sofyan Eka Febriyanto
        </p>
      </div>
    </footer>
  );
};
