'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion, useReducedMotion, type Variants } from 'motion/react';
import { ArrowRightIcon } from './icons';

const container: Variants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.09, delayChildren: 0.08 }
  }
};

const item: Variants = {
  hidden: { opacity: 0, y: 28, filter: 'blur(8px)' },
  show: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] }
  }
};

const portrait: Variants = {
  hidden: { opacity: 0, scale: 0.97, clipPath: 'inset(12% 12% 12% 12% round 20px)' },
  show: {
    opacity: 1,
    scale: 1,
    clipPath: 'inset(0% 0% 0% 0% round 20px)',
    transition: { duration: 0.8, delay: 0.25, ease: [0.22, 1, 0.36, 1] }
  }
};

export const Hero = () => {
  const reduceMotion = useReducedMotion();

  if (reduceMotion) {
    return (
      <section className="container-page grid items-center gap-12 pt-14 md:grid-cols-12 md:pt-24">
        <div className="space-y-7 md:col-span-7">
          <HeroCopy />
        </div>
        <div className="md:col-span-5">
          <Portrait />
        </div>
      </section>
    );
  }

  return (
    <section className="container-page grid items-center gap-12 pt-14 md:grid-cols-12 md:pt-24">
      <motion.div
        className="space-y-7 md:col-span-7"
        variants={container}
        initial="hidden"
        animate="show"
      >
        <HeroCopy animated />
      </motion.div>
      <div className="md:col-span-5">
        <Portrait animated />
      </div>
    </section>
  );
};

const HeroCopy = ({ animated = false }: { animated?: boolean }) => {
  const HeadingTag = animated ? motion.h1 : 'h1';
  const headingProps = animated ? { variants: item } : {};
  const subProps = animated ? { variants: item } : {};
  const ctaProps = animated ? { variants: item } : {};

  return (
    <>
      <HeadingTag
        {...headingProps}
        className="font-heading text-[clamp(2.9rem,8vw,5.75rem)] font-semibold leading-[0.98] tracking-[-0.03em]"
      >
        Building with code.
        <br />
        Thinking with{' '}
        <span className="font-body font-medium italic tracking-normal text-accent">
          data.
        </span>
      </HeadingTag>
      <motion.p
        {...subProps}
        className="max-w-[52ch] text-lg leading-relaxed text-muted md:text-xl"
      >
        Software developer: Laravel and Flutter background, now going deep on Go.
        I own one system end to end, the API, the app, and the server it runs on.
      </motion.p>
      <motion.div {...ctaProps} className="flex flex-wrap gap-4">
        <Link href="/projects" className="btn-primary group">
          See projects
          <ArrowRightIcon className="h-4 w-4 transition-transform duration-fast ease-expo group-hover:translate-x-0.5" />
        </Link>
        <Link href="/contact" className="btn-ghost">
          Start a project
        </Link>
      </motion.div>
    </>
  );
};

const Portrait = ({ animated = false }: { animated?: boolean }) => {
  const ImageWrap = animated ? motion.div : 'div';
  const wrapProps = animated ? { variants: portrait, initial: 'hidden', animate: 'show' } : {};

  return (
  <figure className="mx-auto w-full max-w-sm md:max-w-none">
    <ImageWrap {...wrapProps} className="relative">
      <span
        aria-hidden="true"
        className="absolute inset-0 translate-x-3 translate-y-3 rounded-panel border border-borderStrong"
      />
      <Image
        src="/images/profile.jpg?v=2"
        alt="Portrait of Sofyan Eka Febriyanto"
        width={720}
        height={720}
        priority
        className="relative aspect-square w-full rounded-panel object-cover shadow-panel"
      />
    </ImageWrap>
    <figcaption className="mt-5 flex flex-wrap items-center gap-2 font-mono text-xs text-muted">
      <span className="h-2 w-2 shrink-0 rounded-full bg-success" aria-hidden="true" />
      <span>Available for freelance</span>
      <span aria-hidden="true">·</span>
      <span>Bandung, Indonesia</span>
    </figcaption>
  </figure>
  );
};
