import Link from 'next/link';

import { canonicalFor } from '@/lib/seo';
import { DownloadIcon } from '@/components/icons';
export const metadata = {
  alternates: canonicalFor('/resume'),
  title: 'Resume',
  description: 'Resume Sofyan Eka Febriyanto, developer Laravel dan Flutter.'
};

export default function ResumePage() {
  return (
    <div className="container-page space-y-12 py-16">
      <section className="max-w-2xl space-y-4">
        <h1 className="font-heading text-4xl tracking-tight md:text-5xl">Sofyan Eka Febriyanto</h1>
        <p className="text-lg leading-relaxed text-muted">
          Developer Laravel dan Flutter. Building with Code, Thinking with Data. CV lengkapnya
          bisa diunduh di bawah, versi Bahasa Indonesia untuk lamaran kerja dan versi Bahasa
          Inggris untuk klien freelance.
        </p>
        <div className="flex flex-wrap gap-4">
          <Link href="/resume.pdf" download className="btn-primary">
            <DownloadIcon className="h-4 w-4" />
            Unduh CV Bahasa Indonesia
          </Link>
          <Link href="/resume-en.pdf" download className="btn-ghost">
            <DownloadIcon className="h-4 w-4" />
            Download CV in English
          </Link>
        </div>
      </section>

      <section className="grid gap-8 md:grid-cols-2">
        <div className="card space-y-4">
          <h2 className="font-heading text-2xl">Pengalaman dan project</h2>
          <div className="space-y-3 text-sm text-muted">
            <div>
              <p className="font-semibold text-text">MDA Partner</p>
              <p>Revamp landing page Next.js, React, Tailwind, dan Prisma sesuai Figma.</p>
            </div>
            <div>
              <p className="font-semibold text-text">Kenfa</p>
              <p>E-commerce WordPress WooCommerce dan sistem reseller Laravel.</p>
            </div>
            <div>
              <p className="font-semibold text-text">Noir Company</p>
              <p>Sistem 18 divisi AI otonom berbasis Python, live di company.noirstudio.web.id.</p>
            </div>
            <div>
              <p className="font-semibold text-text">Kantor AI v3</p>
              <p>Produk tim AI untuk kreator dan agensi, live di sefy.my.id/kantorv3.</p>
            </div>
          </div>
        </div>
        <div className="card space-y-4">
          <h2 className="font-heading text-2xl">Kontak</h2>
          <div className="space-y-3 text-sm text-muted">
            <p>GitHub: SofyanEkaFebriyanto</p>
            <p>Portofolio: sefy.my.id dan sofyan.bond</p>
            <p>Instagram: @fya.n9</p>
            <p>Baleendah, Bandung, Indonesia</p>
          </div>
        </div>
      </section>

      <section className="card space-y-4">
        <h2 className="font-heading text-2xl">Keahlian</h2>
        <div className="flex flex-wrap gap-3">
          {[
            'Laravel',
            'Flutter',
            'Go',
            'React',
            'Next.js',
            'Python',
            'MySQL',
            'SQLite',
            'REST API',
            'Git',
            'Docker',
            'Cloudflare',
            'Tailscale',
            'Linux'
          ].map((skill) => (
            <span key={skill} className="tag">
              {skill}
            </span>
          ))}
        </div>
      </section>
    </div>
  );
}
