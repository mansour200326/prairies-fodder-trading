'use client';

import Image from 'next/image';
import { motion, useReducedMotion, type Variants } from 'framer-motion';
import { useTranslations } from 'next-intl';

export function Hero() {
  const t = useTranslations('hero');
  const reduceMotion = useReducedMotion();

  const container: Variants = {
    hidden: {},
    show: {
      transition: { staggerChildren: 0.12, delayChildren: 0.08 },
    },
  };
  const item: Variants = {
    hidden: { opacity: 0, y: 22 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.85, ease: [0.2, 0.8, 0.2, 1] },
    },
  };

  return (
    <section className="hero" id="top">
      <div className="hero-media" aria-hidden="true">
        <Image
          src="/images/hero-field.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="hero-photo"
        />
        <div className="hero-shade" />
      </div>

      <div className="wrap hero-grid">
        <motion.div
          className="hero-inner"
          variants={container}
          initial={reduceMotion ? false : 'hidden'}
          animate="show"
        >
          <motion.div className="hero-lockup" variants={item}>
            <Image
              src="/brand/lockup-light.png"
              alt="Prairies Fodder Trading — سهول"
              width={280}
              height={248}
              priority
              className="hero-lockup-img"
            />
          </motion.div>
          <motion.span className="eyebrow" variants={item}>
            {t('eyebrow')}
          </motion.span>
          <motion.h1 variants={item}>
            {t.rich('title', {
              br: () => <br />,
              accent: (chunks) => <span className="accent">{chunks}</span>,
            })}
          </motion.h1>
          <motion.p className="sub" variants={item}>
            {t('sub')}
          </motion.p>
          <motion.div className="cta-row" variants={item}>
            <a href="#contact" className="btn btn-gold btn-lg">
              {t('ctaPrimary')} <span className="arrow">→</span>
            </a>
            <a href="#products" className="btn btn-ghost btn-lg">
              {t('ctaSecondary')}
            </a>
          </motion.div>
          <motion.p className="hero-legal" variants={item}>
            {t('legal')}
          </motion.p>
        </motion.div>
      </div>

      <div className="scroll-cue" aria-hidden="true">
        <span>{t('scroll')}</span>
        <span className="line" />
      </div>
    </section>
  );
}
