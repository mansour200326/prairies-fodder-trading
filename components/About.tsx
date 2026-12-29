import Image from 'next/image';
import { useTranslations } from 'next-intl';
import { Reveal } from './ui/Reveal';

export function About() {
  const t = useTranslations('about');

  return (
    <section className="about pad" id="about">
      <div className="wrap about-grid">
        <Reveal className="about-photo">
          <Image
            src="/images/hay-shed.jpg"
            alt="Round hay bales stored in an open farm shed at dusk"
            fill
            sizes="(max-width: 900px) 100vw, 48vw"
          />
        </Reveal>

        <Reveal className="about-copy" delay={0.08}>
          <span className="eyebrow">{t('eyebrow')}</span>
          <h2>{t.rich('title', { br: () => <br /> })}</h2>
          <p className="lead">{t('lead')}</p>
          <p>{t('p1')}</p>
          <p>{t('p2')}</p>

          <dl className="about-facts">
            <div>
              <dt>{t('legalLabel')}</dt>
              <dd>{t('legalName')}</dd>
            </div>
            <div>
              <dt>{t('placeLabel')}</dt>
              <dd>{t('place')}</dd>
            </div>
            <div>
              <dt>{t('activityLabel')}</dt>
              <dd>{t('activity')}</dd>
            </div>
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
