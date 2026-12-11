'use client';

import { motion, useReducedMotion, type Variants } from 'motion/react';
import { values } from '@/data/values';

const list: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } }
};

const row: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] }
  }
};

export const ValuesList = () => {
  const reduceMotion = useReducedMotion();

  if (reduceMotion) {
    return (
      <ul className="border-b border-border">
        {values.map((value) => (
          <ValueRow key={value.title} title={value.title} description={value.description} />
        ))}
      </ul>
    );
  }

  return (
    <motion.ul
      className="border-b border-border"
      variants={list}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: '-64px' }}
    >
      {values.map((value) => (
        <motion.li key={value.title} variants={row}>
          <ValueRow title={value.title} description={value.description} />
        </motion.li>
      ))}
    </motion.ul>
  );
};

const ValueRow = ({ title, description }: { title: string; description: string }) => (
  <div className="group grid items-baseline gap-2 border-t border-border py-6 transition-colors duration-base ease-expo hover:bg-card/60 md:grid-cols-[minmax(0,1fr)_minmax(0,1.35fr)_auto] md:gap-8 md:px-4">
    <h3 className="font-heading text-2xl tracking-tight transition-transform duration-slow ease-expo group-hover:translate-x-1">
      {title}
    </h3>
    <p className="max-w-[58ch] text-muted">{description}</p>
    <span
      aria-hidden="true"
      className="hidden h-2.5 w-2.5 rotate-45 bg-accent transition-transform duration-slow ease-expo group-hover:rotate-[135deg] md:block"
    />
  </div>
);
