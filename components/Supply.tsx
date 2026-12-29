import Image from 'next/image';
import { useTranslations } from 'next-intl';
import { supplyNotes, supplySteps } from '@/lib/data';
import { Reveal } from './ui/Reveal';

export function Supply() {
  const t = useTranslations('supply');

  return (
    <section className="supply pad" id="supply">
      <div className="wrap">
        <div className="supply-top">
          <Reveal className="sec-head">
            <span className="eyebrow">{t('eyebrow')}</span>
            <h2>{t('title')}</h2>
            <p>{t('intro')}</p>
          </Reveal>
          <Reveal className="supply-photo" delay={0.08}>
            <Image
              src="/images/horse-hay.jpg"
              alt="White horse eating hay in a paddock"
              fill
              sizes="(max-width: 900px) 100vw, 42vw"
            />
          </Reveal>
        </div>

        <div className="supply-steps">
          {supplySteps.map((step, i) => (
            <Reveal key={step.id} delay={i * 0.06}>
              <article className="supply-step">
                <span>{step.no}</span>
                <h3>{t(`steps.${step.id}.title`)}</h3>
                <p>{t(`steps.${step.id}.desc`)}</p>
              </article>
            </Reveal>
          ))}
        </div>

        <div className="supply-notes">
          {supplyNotes.map((note, i) => (
            <Reveal key={note.id} delay={i * 0.06}>
              <article>
                <h3>{t(`notes.${note.id}.title`)}</h3>
                <p>{t(`notes.${note.id}.desc`)}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
